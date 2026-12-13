import requests
import os
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_ADMIN_EMAIL", "admin@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
token = res.json()["token"]
headers = {"Authorization": f"Bearer {token}", "X-User-Id": "63"}

img_path = "dataset/processed/test/Wheat Rust/0009886ae21802c9dd617d09c61b0709.png"
with open(img_path, "rb") as f:
    files = {"image": (os.path.basename(img_path), f, "image/png")}
    res = requests.post("http://localhost:9090/api/diseases/detect", headers=headers, files=files)
    print(res.status_code)
    print(res.text)

res2 = requests.get(f"http://localhost:9090/api/diseases/reports", headers=headers)
reports = res2.json()
print("Latest report:")
print(reports[0])
