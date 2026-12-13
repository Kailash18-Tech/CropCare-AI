import requests
from config.env_loader import get_env, require_env

login_res = requests.post(
    "http://localhost:9090/api/auth/login",
    json={
        "email": get_env("CROPCARE_TEST_FARMER_EMAIL", "farmer@cropcare.com"),
        "password": require_env("CROPCARE_TEST_PASSWORD"),
    },
)
token = login_res.json().get("token")
user_id = login_res.json().get("userId")
print(f"Logged in user_id: {user_id}")

headers = {'Authorization': f'Bearer {token}'}
# Fetch farmer profile from farmer-service via gateway
farmer_res = requests.get(f"http://localhost:9090/api/farmers/user/{user_id}", headers=headers)
print(f"Farmer service response: {farmer_res.status_code}")
farmer_data = farmer_res.json()
farmer_id = farmer_data.get("farmerId")
print(f"Actual farmer_id: {farmer_id}")

# Fetch reports using user_id
reports_by_user = requests.get(f"http://localhost:9090/api/diseases/reports/farmer/{user_id}", headers=headers).json()
print(f"Reports fetched with user_id: {len(reports_by_user)}")

# Fetch reports using farmer_id
reports_by_farmer = requests.get(f"http://localhost:9090/api/diseases/reports/farmer/{farmer_id}", headers=headers).json()
print(f"Reports fetched with farmer_id: {len(reports_by_farmer)}")
