import requests
import time
from config.env_loader import require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")
email = f"farmer_{int(time.time())}@cropcare.com"
requests.post("http://localhost:9090/api/auth/register", json={
    "fullName": "Debug Farmer",
    "email": email,
    "password": test_password,
    "role": "FARMER"
})

login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
token = login_res.json().get("token")
user_id = login_res.json().get("userId")

res = requests.post(f"http://localhost:9090/api/farmers", headers={"Authorization": f"Bearer {token}"}, json={
    "userId": user_id, "farmSize": 5.0, "primaryCrops": "Wheat", "soilType": "Red", "farmingType": "Organic", "irrigationType": "Drip"
})
print("Create profile:", res.status_code, res.text)

farmer_res = requests.get(f"http://localhost:9090/api/farmers/user/{user_id}", headers={"Authorization": f"Bearer {token}"})
print("Get profile:", farmer_res.status_code, farmer_res.text)
