import requests
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_ADMIN_EMAIL", "admin@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
token = res.json()["token"]
headers = {"Authorization": f"Bearer {token}"}

res2 = requests.get(f"http://localhost:9090/api/diseases/reports", headers=headers)
reports = res2.json()
districts = set([r.get("district") for r in reports])
print(f"Districts in DB: {districts}")
