import os
from pathlib import Path


def load_project_env() -> None:
    """Load key=value pairs from the nearest ancestor .env file without overwriting OS env vars."""
    cur = Path(__file__).resolve().parent
    for parent in (cur, *cur.parents):
        env_path = parent / ".env"
        if env_path.is_file():
            for raw_line in env_path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                os.environ.setdefault(key.strip(), value.strip())
            break


def get_env(key: str, default: str) -> str:
    load_project_env()
    return os.environ.get(key) or default


def require_env(key: str) -> str:
    load_project_env()
    value = os.environ.get(key)
    if not value:
        raise RuntimeError(
            f"Missing required environment variable '{key}'. "
            "Configure it in the root .env file or export it in your shell."
        )
    return value
