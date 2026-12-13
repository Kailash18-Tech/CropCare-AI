#!/bin/bash
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR" || exit 1
if [ -f "$SCRIPT_DIR/../.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$SCRIPT_DIR/../.env"
  set +a
fi

echo "Starting Eureka..."
cd eureka-server && ./mvnw spring-boot:run > /dev/null 2>&1 &
EUREKA_PID=$!
sleep 15

echo "Starting Auth Service..."
cd ../auth-service && ./mvnw spring-boot:run > /dev/null 2>&1 &
AUTH_PID=$!

echo "Starting API Gateway..."
cd ../api-gateway && ./mvnw spring-boot:run > /dev/null 2>&1 &
GATEWAY_PID=$!

echo "Starting Weather Service..."
cd ../weather-service && ./mvnw spring-boot:run > /dev/null 2>&1 &
WEATHER_PID=$!

sleep 30

echo "Logging in..."
TEST_EMAIL="${CROPCARE_TEST_WEATHER_EMAIL:-testfarmer@example.com}"
TEST_PASSWORD="${CROPCARE_TEST_WEATHER_PASSWORD:?Set CROPCARE_TEST_WEATHER_PASSWORD in .env}"
LOGIN_RES=$(curl -s -X POST http://localhost:9090/api/auth/login -H "Content-Type: application/json" -d "{\"email\": \"$TEST_EMAIL\", \"password\": \"$TEST_PASSWORD\"}")
TOKEN=$(echo $LOGIN_RES | grep -o '"token":"[^"]*' | grep -o '[^"]*$')

echo "Testing Weather by Location via Gateway..."
curl -s -i -H "Authorization: Bearer $TOKEN" "http://localhost:9090/api/weather?location=Coimbatore"

echo ""
echo "Testing Weather by Coordinates via Gateway..."
curl -s -i -H "Authorization: Bearer $TOKEN" "http://localhost:9090/api/weather?lat=11.12&lon=77.34"

echo ""
kill $EUREKA_PID $AUTH_PID $GATEWAY_PID $WEATHER_PID
