import requests
import json
from config.env_loader import get_env, require_env

farmer_email = get_env("CROPCARE_TEST_COIMBATORE_EMAIL", "coimbatore_farmer@cropcare.com")
test_password = require_env("CROPCARE_TEST_PASSWORD")

url = "http://localhost:9090/api/auth/register"
payload = {
    "fullName": "Coimbatore Farmer",
    "email": farmer_email,
    "password": test_password,
    "role": "FARMER"
}
res = requests.post(url, json=payload)
print(f"Register status: {res.status_code}")

login_url = "http://localhost:9090/api/auth/login"
res_login = requests.post(login_url, json={"email": farmer_email, "password": test_password})
token = res_login.json()["token"]
user_id = res_login.json()["userId"]
print(f"User ID: {user_id}")

headers = {"Authorization": f"Bearer {token}"}
# Update user to have district Coimbatore
update_payload = {
    "district": "Coimbatore",
    "state": "Tamil Nadu"
}
res_update = requests.put(f"http://localhost:9090/api/users/{user_id}", headers=headers, json=update_payload)
print(f"Update User status: {res_update.status_code}")

# Register farmer profile
farmer_payload = {
    "userId": user_id,
    "farmSize": 5.0,
    "primaryCrops": "Wheat",
    "soilType": "Red",
    "farmingType": "Organic",
    "irrigationType": "Drip"
}
res_farmer = requests.post(f"http://localhost:9090/api/farmers", headers=headers, json=farmer_payload)
print(f"Register Farmer profile status: {res_farmer.status_code}")
