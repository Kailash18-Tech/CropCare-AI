import requests

url = "http://localhost:8090/api/ai/predict"
# Standard request like RestTemplate might send if MultipartFile doesn't provide filename properly
files = {'file': ('', open('test.jpg', 'rb'), 'image/jpeg')}
res = requests.post(url, files=files)
print(f"Status: {res.status_code}")
print(res.text)
