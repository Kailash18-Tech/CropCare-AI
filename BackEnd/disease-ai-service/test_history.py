import requests
import base64
import json
from config.env_loader import get_env, require_env

def get_token(email, password):
    url = "http://localhost:9090/api/auth/login"
    payload = {"email": email, "password": password}
    response = requests.post(url, json=payload)
    if response.status_code == 200:
        return response.json().get("token")
    else:
        print("Failed to get token:", response.text)
        return None

base_url = "http://localhost:9090"
jwt = get_token(
    get_env("CROPCARE_TEST_FARMER_EMAIL", "farmer@cropcare.com"),
    require_env("CROPCARE_TEST_PASSWORD"),
)

headers = {
    "Authorization": f"Bearer {jwt}"
}

# decode jwt
parts = jwt.split('.')
padding = '=' * (4 - len(parts[1]) % 4)
payload = json.loads(base64.b64decode(parts[1] + padding).decode('utf-8'))
user_id = payload.get("userId")
print(f"User ID from JWT: {user_id}")

print(f"Fetching /api/farmers/user/{user_id}")
res = requests.get(f"{base_url}/api/farmers/user/{user_id}", headers=headers)
print(res.status_code, res.text)

if res.status_code == 200:
    farmer_id = res.json()["farmerId"]
    print(f"\nFetching /api/diseases/reports/farmer/{farmer_id}")
    res2 = requests.get(f"{base_url}/api/diseases/reports/farmer/{farmer_id}", headers=headers)
    print(res2.status_code)
    reports = res2.json()
    for r in reports[:5]:
        print(f"ID: {r['id']}, Crop: {r['cropName']}, Disease: {r['diseaseName']}, Conf: {r['confidence']}, FarmerId: {r['farmerId']}")

    print("\nFetching /api/diseases/reports (Admin view)")
    res3 = requests.get(f"{base_url}/api/diseases/reports", headers=headers)
    print(res3.status_code)
    all_reports = res3.json()
    for r in all_reports[:5]:
        print(f"ID: {r['id']}, Crop: {r['cropName']}, Disease: {r['diseaseName']}, Conf: {r['confidence']}, FarmerId: {r['farmerId']}")
