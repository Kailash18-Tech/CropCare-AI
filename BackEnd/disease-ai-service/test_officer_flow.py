import requests
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_OFFICER_EMAIL", "officer@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
if res.status_code != 200:
    print(f"Login failed: {res.status_code}")
    exit(1)

token = res.json()["token"]
user_id = res.json()["userId"]
headers = {"Authorization": f"Bearer {token}", "X-User-Id": str(user_id)}

# Get Officer profile to find their district
res_profile = requests.get(f"http://localhost:9090/api/users/{user_id}", headers=headers)
profile = res_profile.json()
district = profile.get("district")
print(f"Officer District: '{district}'")

# Get Reports
res_reports = requests.get(f"http://localhost:9090/api/diseases/reports?district={district}", headers=headers)
reports = res_reports.json()
print(f"Reports returned for district {district}: {len(reports)}")
if reports:
    print(reports[0])

# Get ALL Reports
res_all = requests.get(f"http://localhost:9090/api/diseases/reports", headers=headers)
all_reports = res_all.json()
print(f"Total Reports in DB: {len(all_reports)}")
