import requests

url = "http://localhost:8084/api/diseases/detect"
# No filename provided here ('')
files = {'image': ('', open('test.jpg', 'rb'), 'image/jpeg')}
headers = {'X-User-Id': '1'}
res = requests.post(url, files=files, headers=headers)
print(f"Status: {res.status_code}")
print(res.text)
