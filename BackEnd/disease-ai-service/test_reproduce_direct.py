import requests

print("Sending POST request to /api/diseases/detect directly to disease-service (8084)...")
url = "http://localhost:8084/api/diseases/detect"
files = {'image': ('test.jpg', open('test.jpg', 'rb'), 'image/jpeg')}
headers = {'X-User-Id': '1'}
try:
    res = requests.post(url, files=files, headers=headers)
    print(f"Status: {res.status_code}")
    print(res.text)
except Exception as e:
    print(f"Error: {e}")
