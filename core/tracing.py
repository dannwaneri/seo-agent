"""Opt-in Sentry Agent Tracing for seo-agent.

Nothing happens unless SENTRY_DSN is set. When it is set, the Anthropic
integration traces every messages.create call (model, tokens, latency) and
core/audit_agent.py adds invoke_agent and execute_tool spans around it.

Env vars:
    SENTRY_DSN          project DSN (required to turn tracing on)
    SENTRY_ENVIRONMENT  name for this version of the agent, e.g. "v1-baseline"
"""
import os
import subprocess

_initialized = False


def _git_sha() -> str:
    try:
        out = subprocess.run(
            ["git", "rev-parse", "--short", "HEAD"],
            capture_output=True, text=True, timeout=5,
            cwd=os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        )
        return out.stdout.strip() or "unknown"
    except Exception:
        return "unknown"


def init_sentry() -> bool:
    """Start Sentry if SENTRY_DSN is set. Returns True when tracing is on."""
    global _initialized
    if _initialized:
        return True
    dsn = os.environ.get("SENTRY_DSN")
    if not dsn:
        return False

    import sentry_sdk

    sentry_sdk.init(
        dsn=dsn,
        traces_sample_rate=1.0,
        environment=os.environ.get("SENTRY_ENVIRONMENT", "dev"),
        release=f"seo-agent@{_git_sha()}",
        data_collection={"gen_ai": {"inputs": True, "outputs": True}},
    )
    _initialized = True
    return True


def flush() -> None:
    if _initialized:
        import sentry_sdk
        sentry_sdk.flush(timeout=10)
