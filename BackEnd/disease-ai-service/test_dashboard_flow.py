import requests
import time
from config.env_loader import require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")

print("Registering new farmer...")
email = f"farmer_{int(time.time())}@cropcare.com"
requests.post("http://localhost:9090/api/auth/register", json={
    "fullName": "Test Farmer Dashboard",
    "email": email,
    "password": test_password,
    "role": "FARMER"
})

login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
token = login_res.json().get("token")
user_id = login_res.json().get("userId")

# Create farmer profile
requests.post(f"http://localhost:9090/api/farmers", headers={"Authorization": f"Bearer {token}"}, json={
    "userId": user_id, "farmSize": 5.0, "primaryCrops": "Wheat", "district": "Madurai"
})

farmer_res = requests.get(f"http://localhost:9090/api/farmers/user/{user_id}", headers={"Authorization": f"Bearer {token}"})
farmer_id = farmer_res.json().get("farmerId")
print(f"Farmer ID created: {farmer_id}")

print("Checking reports BEFORE scan via endpoint called by Dashboard...")
headers = {'Authorization': f'Bearer {token}'}
before_reports = requests.get(f"http://localhost:9090/api/diseases/reports/farmer/{farmer_id}", headers=headers).json()
print(f"Total reports before: {len(before_reports)}")

print("Sending POST request to /api/diseases/detect via Gateway...")
url = "http://localhost:9090/api/diseases/detect"
files = {'image': ('test_frontend_image.jpg', open('test.jpg', 'rb'), 'image/jpeg')}
headers_with_auth = {'Authorization': f'Bearer {token}'}
res = requests.post(url, files=files, headers=headers_with_auth)
print(f"Detect status: {res.status_code}")
report_id = res.json().get("reportId")
print(f"Report ID created: {report_id}")

print("Checking reports AFTER scan via endpoint called by Dashboard...")
after_reports = requests.get(f"http://localhost:9090/api/diseases/reports/farmer/{farmer_id}", headers=headers).json()
print(f"Total reports after: {len(after_reports)}")
if len(after_reports) > 0:
    print(f"First report disease name: {after_reports[0].get('diseaseName')}")
    print(f"First report crop name: {after_reports[0].get('cropName')}")
