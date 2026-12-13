import requests
import time
from config.env_loader import require_env

test_password = require_env("CROPCARE_TEST_PASSWORD")

print("Waiting for disease-service to be up...")
for _ in range(60):
    try:
        r = requests.get("http://localhost:8084/actuator/health")
        if r.status_code == 200:
            print("Disease service is UP!")
            break
    except:
        time.sleep(1)

# Register a user
print("Registering user...")
email = f"farmer_{int(time.time())}@cropcare.com"
requests.post("http://localhost:9090/api/auth/register", json={
    "fullName": "Test Farmer",
    "email": email,
    "password": test_password,
    "role": "FARMER"
})

print("Logging in to get token...")
login_res = requests.post("http://localhost:9090/api/auth/login", json={"email": email, "password": test_password})
token = login_res.json().get("token")
user_id = login_res.json().get("userId")
print(f"Token obtained: {token[:20]}...")

# Create farmer profile
requests.post(f"http://localhost:9090/api/farmers", headers={"Authorization": f"Bearer {token}"}, json={
    "userId": user_id, "farmSize": 5.0, "primaryCrops": "Wheat"
})

print("Sending POST request to /api/diseases/detect via Gateway...")
url = "http://localhost:9090/api/diseases/detect"
files = {'image': ('test_frontend_image.jpg', open('test.jpg', 'rb'), 'image/jpeg')}
headers = {'Authorization': f'Bearer {token}'}

try:
    res = requests.post(url, files=files, headers=headers)
    print(f"Status: {res.status_code}")
    print(res.text)
except Exception as e:
    print(f"Error: {e}")
