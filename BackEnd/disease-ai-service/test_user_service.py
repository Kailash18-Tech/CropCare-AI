import requests
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_OFFICER_EMAIL", "officer@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
token = res.json()["token"]
headers = {"Authorization": f"Bearer {token}"}
user_id = res.json()["userId"]

res2 = requests.get(f"http://localhost:9090/api/users/{user_id}", headers=headers)
print("USER SERVICE RESPONSE:")
print(res2.json())
