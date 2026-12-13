import requests
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_ADMIN_EMAIL", "admin@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}  # Use admin to get all reports if needed, but endpoint doesn't check roles
res = requests.post(url, json=payload)
token = res.json().get("token", "")

headers = {"Authorization": f"Bearer {token}"}
res2 = requests.get("http://localhost:9090/api/diseases/reports", headers=headers)
data = res2.json()

print(f"TOTAL REPORTS: {len(data)}")

coimbatore_count = 0
null_count = 0
healthy_count = 0
non_healthy_count = 0

for r in data:
    if r.get('district') == 'Coimbatore':
        coimbatore_count += 1
    elif r.get('district') is None:
        null_count += 1

    if r.get('diseaseName') == 'Healthy':
        healthy_count += 1
    elif r.get('diseaseName') is not None:
        non_healthy_count += 1

print(f"Coimbatore: {coimbatore_count}")
print(f"NULL DISTRICT: {null_count}")
print(f"Healthy: {healthy_count}")
print(f"Non-Healthy: {non_healthy_count}")
print("\nFirst 3 records:")
for r in data[:3]:
    print(r)
