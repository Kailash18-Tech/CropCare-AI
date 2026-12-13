import requests
import time

def wait_for_service(url, name):
    for i in range(60):
        try:
            requests.get(url)
            print(f"{name} is up.")
            return
        except:
            time.sleep(1)
    print(f"Timeout waiting for {name}")

wait_for_service("http://localhost:8761", "Eureka")
wait_for_service("http://localhost:9090/actuator/health", "Gateway")
wait_for_service("http://localhost:8084/actuator/health", "Disease Service")
wait_for_service("http://localhost:8090/health", "AI Service")

# Create a dummy image
with open("test.jpg", "wb") as f:
    f.write(b"\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x01\x00H\x00H\x00\x00\xff\xdb\x00C\x00\x08\x06\x06\x07\x06\x05\x08\x07\x07\x07\t\t\x08\n\x0c\x14\r\x0c\x0b\x0b\x0c\x19\x12\x13\x0f\x14\x1d\x1a\x1f\x1e\x1d\x1a\x1c\x1c $.' \",#\x1c\x1c(7),01444\x1f'9=82<.342\xff\xc0\x00\x0b\x08\x00\x01\x00\x01\x01\x01\x11\x00\xff\xc4\x00\x1f\x00\x00\x01\x05\x01\x01\x01\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x01\x02\x03\x04\x05\x06\x07\x08\t\n\x0b\xff\xda\x00\x08\x01\x01\x00\x00?\x00\x00\xff\xd9")

print("Sending POST request to /api/diseases/detect via Gateway...")
url = "http://localhost:9090/api/diseases/detect"
files = {'image': ('test.jpg', open('test.jpg', 'rb'), 'image/jpeg')}
headers = {'X-User-Id': '1'}
try:
    res = requests.post(url, files=files, headers=headers)
    print(f"Status: {res.status_code}")
    print(res.text)
except Exception as e:
    print(f"Error: {e}")
