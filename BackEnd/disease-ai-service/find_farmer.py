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

res2 = requests.get(f"http://localhost:9090/api/users", headers=headers)
for user in res2.json().get("content", []):
    if user.get("role") == "FARMER":
        print(f"Farmer userId: {user.get('userId')}, email: {user.get('email')}, name: {user.get('fullName')}, district: {user.get('district')}")
