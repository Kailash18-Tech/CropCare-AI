import requests
import time
import random
from config.env_loader import require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")
email = f"farmer_{int(time.time())}@cropcare.com"
requests.post("http://localhost:9090/api/auth/register", json={
    "fullName": "Correct Farmer",
    "email": email,
    "password": test_password,
    "role": "FARMER"
})

login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
token = login_res.json().get("token")
user_id = login_res.json().get("userId")
headers = {"Authorization": f"Bearer {token}"}

# Create farmer profile properly
f_res = requests.post(f"http://localhost:9090/api/farmers", headers=headers, json={
    "userId": user_id, "farmerCode": f"FC{random.randint(1000, 9999)}", "farmSize": 5.0, "primaryCrops": "Wheat", "soilType": "Red", "farmingType": "Organic", "irrigationType": "Drip"
})
print("Farmer Profile created:", f_res.status_code)

farmer_res = requests.get(f"http://localhost:9090/api/farmers/user/{user_id}", headers=headers).json()
farmer_id = farmer_res.get("farmerId")
print(f"Logged-in User ID: {user_id} -> Actual Farmer ID: {farmer_id}")

print("Sending POST request to /api/diseases/detect via Gateway...")
url = "http://localhost:9090/api/diseases/detect"
files = {'image': ('test_frontend_image.jpg', open('test.jpg', 'rb'), 'image/jpeg')}
res = requests.post(url, files=files, headers=headers)
print(f"Detect status: {res.status_code}")
report_id = res.json().get("reportId")
print(f"Created Report ID: {report_id}")

print("Dashboard calling /api/diseases/reports/farmer/{farmerId}...")
after_reports = requests.get(f"http://localhost:9090/api/diseases/reports/farmer/{farmer_id}", headers=headers).json()
print(f"Dashboard received total scans: {len(after_reports)}")
for r in after_reports:
    print(f"- ID: {r.get('id')}, Crop: {r.get('cropName')}, Disease: {r.get('diseaseName')}")
