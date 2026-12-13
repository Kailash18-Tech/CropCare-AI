import requests
from config.env_loader import get_env, require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")
login_res = requests.post(
    "http://localhost:9090/api/auth/login",
    json={
        "email": get_env("CROPCARE_TEST_FARMER_EMAIL", "farmer@cropcare.com"),
        "password": test_password,
    },
)
token = login_res.json().get("token")
if not token:
    print("Could not login, creating a new user")
    import time
    email = f"farmer_{int(time.time())}@cropcare.com"
    requests.post("http://localhost:9090/api/auth/register", json={
        "fullName": "Test Farmer",
        "email": email,
        "password": test_password,
        "role": "FARMER"
    })
    login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
    token = login_res.json().get("token")

res = requests.get("http://localhost:9090/api/schemes/active", headers={"Authorization": f"Bearer {token}"})
print(f"Active Schemes: {res.status_code}, Count: {len(res.json()) if res.status_code == 200 else res.text}")
if res.status_code == 200 and len(res.json()) > 0:
    for s in res.json()[:3]:
        print(f" - {s.get('name')}")
