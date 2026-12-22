"""Run the audit agent with a local model in Ollama (v7).

Used only when AGENT_PROVIDER=ollama. LocalClient has the one method the agent
loop needs, messages.create, and turns Anthropic-style messages and tools into
OpenAI ones and back. The calls go through the openai package, so Sentry's
OpenAI integration traces them (model, tokens, latency) with no extra code.
"""
import json
import time
import urllib.request
from types import SimpleNamespace

OLLAMA = "http://localhost:11434"
LOCAL_MODEL = "gemma4-e2b-16k"  # agent-runs/gemma4-e2b-16k.Modelfile
CONTEXT = 16384
AUDIT_LIMIT_S = 900  # one audit may take 15 minutes, then it counts as failed


def load_model() -> None:
    """Load the model before the first audit and check its real context size."""
    req = urllib.request.Request(
        f"{OLLAMA}/api/generate", json.dumps({"model": LOCAL_MODEL}).encode(),
        {"Content-Type": "application/json"})
    urllib.request.urlopen(req, timeout=600).read()
    with urllib.request.urlopen(f"{OLLAMA}/api/ps", timeout=10) as r:
        loaded = json.load(r)["models"]
    ctx = next((m.get("context_length") for m in loaded if m["name"].startswith(LOCAL_MODEL)), None)
    if ctx != CONTEXT:
        raise RuntimeError(f"{LOCAL_MODEL} has context {ctx}, expected {CONTEXT}")


def to_openai_messages(system: str, messages: list[dict]) -> list[dict]:
    out = [{"role": "system", "content": system}]
    for m in messages:
        if isinstance(m["content"], str):
            out.append(dict(m))
        elif m["role"] == "assistant":
            text = "".join(b.text for b in m["content"] if b.type == "text")
            calls = [{"id": b.id, "type": "function",
                      "function": {"name": b.name, "arguments": json.dumps(b.input, ensure_ascii=False)}}
                     for b in m["content"] if b.type == "tool_use"]
            msg = {"role": "assistant", "content": text}
            if calls:
                msg["tool_calls"] = calls
            out.append(msg)
        else:
            out += [{"role": "tool", "tool_call_id": r["tool_use_id"], "content": r["content"]}
                    for r in m["content"]]
    return out


def _arguments(raw: str) -> dict:
    """Tool arguments as a dict. Unreadable ones are kept, not repaired."""
    try:
        args = json.loads(raw or "{}")
    except json.JSONDecodeError:
        args = None
    return args if isinstance(args, dict) else {"_bad_arguments": raw}


class LocalClient:
    """One per audit: the time limit counts from when it is made."""

    def __init__(self):
        from openai import OpenAI
        self._client = OpenAI(base_url=f"{OLLAMA}/v1", api_key="ollama", max_retries=0)
        self._deadline = time.monotonic() + AUDIT_LIMIT_S
        self.messages = self  # so client.messages.create(...) works

    def create(self, *, model, max_tokens, system, tools, messages):
        resp = self._client.chat.completions.create(
            model=model,
            max_tokens=max_tokens,
            reasoning_effort="none",
            tools=[{"type": "function", "function": {
                "name": t["name"], "description": t["description"],
                "parameters": t["input_schema"]}} for t in tools],
            messages=to_openai_messages(system, messages),
            timeout=max(1.0, self._deadline - time.monotonic()),
        )
        choice = resp.choices[0]
        content = []
        if choice.message.content:
            content.append(SimpleNamespace(type="text", text=choice.message.content))
        for c in choice.message.tool_calls or []:
            content.append(SimpleNamespace(type="tool_use", id=c.id, name=c.function.name,
                                           input=_arguments(c.function.arguments)))
        has_tools = any(b.type == "tool_use" for b in content)
        return SimpleNamespace(
            content=content,
            stop_reason="tool_use" if has_tools else choice.finish_reason,
            usage=SimpleNamespace(input_tokens=resp.usage.prompt_tokens,
                                  output_tokens=resp.usage.completion_tokens),
        )
