import requests
from config.env_loader import get_env, require_env

login_res = requests.post(
    "http://localhost:9090/api/auth/login",
    json={
        "email": get_env("CROPCARE_TEST_ADMIN_EMAIL", "admin@cropcare.com"),
        "password": require_env("CROPCARE_TEST_PASSWORD"),
    },
)
token = login_res.json().get("token") if login_res.status_code == 200 else ""
if not token:
    print("Could not get admin token, calling directly")

res = requests.get("http://localhost:8084/api/diseases/reports/63")
print("Report 63:", res.status_code, res.text)
