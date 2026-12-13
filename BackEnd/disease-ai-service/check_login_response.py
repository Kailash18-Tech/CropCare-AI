import requests
import json
from config.env_loader import get_env, require_env

url = "http://localhost:9090/api/auth/login"
payload = {
    "email": get_env("CROPCARE_TEST_OFFICER_EMAIL", "officer@cropcare.com"),
    "password": require_env("CROPCARE_TEST_PASSWORD"),
}
res = requests.post(url, json=payload)
print(res.json())
