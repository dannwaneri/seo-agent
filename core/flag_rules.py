"""Rules that count one kind of flag. Used by the agent and agent-runs/summarize.py."""
import re

_ROBOTS = re.compile(r"robots", re.IGNORECASE)
_SIZE = re.compile(r"\d+[ -]bytes|small|minimal", re.IGNORECASE)


def robots_size_flags(flags) -> list[str]:
    """Flags that mention robots.txt together with its size.

    This only finds candidates. A match can still be a correct flag, so read
    the matches by hand before calling them wrong.
    """
    return [f for f in flags or [] if _ROBOTS.search(f) and _SIZE.search(f)]
