import requests
import json
import os
import sys
from config.env_loader import get_env, require_env

GATEWAY_URL = "http://localhost:9090"

def get_token(email, password):
    res = requests.post(f"{GATEWAY_URL}/api/auth/login", json={"email": email, "password": password})
    if res.status_code == 200:
        return res.json()["token"]
    print(f"Login failed for {email}: {res.text}")
    sys.exit(1)

def main():
    print("Obtaining JWT for farmer...")
    farmer_email = get_env("CROPCARE_TEST_FARMER_EMAIL", "farmer@cropcare.com")
    test_password = require_env("CROPCARE_TEST_PASSWORD")
    token = get_token(farmer_email, test_password)
    headers = {"Authorization": f"Bearer {token}"}

    test_images = [
        "dataset/processed/test/Healthy/d7dc327aaa069cf5ba582f48e75be5cf.jpg",
        "dataset/processed/test/Rice Blast/6e0ea497dc6b406c458844885ce02ddd.jpg",
        "dataset/processed/test/Tomato Early Blight/bfb653caeb8eea1161e2260ae8ac6c74.jpg",
        "dataset/processed/test/Tomato Late Blight/fb03a1039f4f12ff402b1b2dc89ece57.jpg",
        "dataset/processed/test/Wheat Rust/0009886ae21802c9dd617d09c61b0709.png" # PNG file
    ]

    print("\n--- 5-CLASS PREDICTION TEST ---")
    for img_path in test_images:
        abs_path = os.path.abspath(img_path)
        if not os.path.exists(abs_path):
            print(f"Skipping {img_path} - file not found")
            continue

        print(f"\nTesting {img_path}...")
        with open(abs_path, 'rb') as f:
            files = {'image': (os.path.basename(abs_path), f, 'image/jpeg')}
            # Note: No farmerId sent because gateway injects X-User-Id
            res = requests.post(f"{GATEWAY_URL}/api/diseases/detect", headers=headers, files=files)
            print(f"Status: {res.status_code}")
            if res.status_code == 200:
                data = res.json()
                print(f"Prediction: {data.get('diseaseName')} (Confidence: {data.get('confidence')}%)")
            else:
                print(f"Error: {res.text}")

    print("\n--- SECURITY TEST: SPOOFING FARMER ID ---")
    with open(test_images[0], 'rb') as f:
        files = {'image': ('test.jpg', f, 'image/jpeg')}
        # Try to send a different farmerId manually (e.g. 9999) to see if backend ignores it
        # The backend no longer takes @RequestParam("farmerId") so passing it won't spoof it.
        spoof_headers = {"Authorization": f"Bearer {token}", "X-User-Id": "9999"}
        res = requests.post(f"{GATEWAY_URL}/api/diseases/detect", headers=spoof_headers, files=files)
        print(f"Spoofed Header X-User-Id Status: {res.status_code}")
        if res.status_code == 200:
            print("Successfully processed (gateway likely overrode the spoofed header).")

    print("\n--- TEST: INVALID IMAGE ---")
    files = {'image': ('test.txt', b"not an image", 'text/plain')}
    res = requests.post(f"{GATEWAY_URL}/api/diseases/detect", headers=headers, files=files)
    print(f"Invalid Image Status: {res.status_code}")
    print(f"Response: {res.text}")

if __name__ == "__main__":
    main()
