import requests
import json
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_FARMER_EMAIL", "farmer@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
if res.status_code == 200:
    token = res.json()["token"]
    user_id = res.json()["userId"]
    print(f"Logged in, userId: {user_id}")

    headers = {"Authorization": f"Bearer {token}", "X-User-Id": str(user_id)}

    # get user details
    res_user = requests.get(f"http://localhost:9090/api/users/{user_id}", headers=headers)
    print(f"User API status: {res_user.status_code}")
    print(f"User details: {res_user.text[:300]}")

    # get farmer details
    res_farmer = requests.get(f"http://localhost:9090/api/farmers/user/{user_id}", headers=headers)
    print(f"Farmer API status: {res_farmer.status_code}")
    print(f"Farmer details: {res_farmer.text[:300]}")
