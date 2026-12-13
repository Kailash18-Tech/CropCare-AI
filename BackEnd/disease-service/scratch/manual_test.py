import os
from pathlib import Path
import requests


def _load_root_env() -> None:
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


_load_root_env()

email = os.environ.get("CROPCARE_TEST_FARMER_EMAIL") or "farmer@cropcare.com"
password = os.environ.get("CROPCARE_TEST_PASSWORD")
if not password:
    raise RuntimeError("Missing CROPCARE_TEST_PASSWORD. Set it in .env or environment.")

auth_url = "http://localhost:9090/api/auth/login"
auth_data = {"email": email, "password": password}
res = requests.post(auth_url, json=auth_data)
token = res.json().get("token")

headers = {"Authorization": f"Bearer {token}"}
url = "http://localhost:9090/api/diseases/detect"
img_path = (
    Path(__file__).resolve().parents[2]
    / "disease-ai-service"
    / "dataset"
    / "processed"
    / "test"
    / "Healthy"
    / "d7dc327aaa069cf5ba582f48e75be5cf.jpg"
)
with open(img_path, "rb") as img_file:
    files = {"image": img_file}
    response = requests.post(url, headers=headers, files=files)
print(response.status_code)
print(response.text)
