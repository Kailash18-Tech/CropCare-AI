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

print("Testing /api/diseases/reports?district=Coimbatore")
res2 = requests.get("http://localhost:9090/api/diseases/reports?district=Coimbatore", headers=headers)
print(f"Status: {res2.status_code}")
try:
    data = res2.json()
    print(f"Type: {type(data)}")
    print(f"Length: {len(data)}")
except Exception as e:
    print(f"Error parsing JSON: {e}")
    print(res2.text)
