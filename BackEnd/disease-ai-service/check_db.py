import requests
import time
from config.env_loader import require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")
email = f"farmer_{int(time.time())}@cropcare.com"
requests.post("http://localhost:9090/api/auth/register", json={
    "fullName": "Test Farmer",
    "email": email,
    "password": test_password,
    "role": "FARMER"
})
login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
token = login_res.json().get("token")

res = requests.get("http://localhost:9090/api/schemes", headers={"Authorization": f"Bearer {token}"})
print(res.status_code)
if res.status_code == 200:
    data = res.json()
    print(f"Total schemes: {len(data)}")
    for d in data:
        print(d['name'])
else:
    print(res.text)
