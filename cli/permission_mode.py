"""Resolve the permission mode shared by the hook and Codex statusline."""

import os


VALID_MODES = ("ask", "safe", "full")
DEFAULT_MODE = "ask"


def resolve_mode(state, terminal_id, cwd):
    sessions = state.get("sessions") or {}
    if terminal_id and sessions.get(terminal_id) in VALID_MODES:
        return sessions[terminal_id]

    if cwd:
        resolved, original = os.path.realpath(cwd), cwd
        while resolved or original:
            for directory in (resolved, original):
                if directory and (mode := sessions.get(f"cwd:{directory}")) in VALID_MODES:
                    return mode
            resolved, original = parent(resolved), parent(original)

    default = state.get("default")
    return default if default in VALID_MODES else DEFAULT_MODE


def parent(path):
    directory = os.path.dirname(path.rstrip(os.sep) or path)
    return directory if directory != path else ""
