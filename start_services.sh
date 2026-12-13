#!/bin/bash
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR" || exit 1
if [ -f "$SCRIPT_DIR/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$SCRIPT_DIR/.env"
  set +a
fi

echo "Starting Eureka..."
cd BackEnd/eureka-server
./mvnw clean package -DskipTests > /dev/null
java -jar target/eureka-server-0.0.1-SNAPSHOT.jar &
EUREKA_PID=$!
cd ../..

echo "Starting Gateway..."
cd BackEnd/api-gateway
./mvnw clean package -DskipTests > /dev/null
java -jar target/api-gateway-0.0.1-SNAPSHOT.jar &
GATEWAY_PID=$!
cd ../..

echo "Starting User Service..."
cd BackEnd/user-service
./mvnw clean package -DskipTests > /dev/null
java -jar target/user-service-0.0.1-SNAPSHOT.jar &
USER_PID=$!
cd ../..

echo "Starting Farmer Service..."
cd BackEnd/farmer-service
./mvnw clean package -DskipTests > /dev/null
java -jar target/farmer-service-0.0.1-SNAPSHOT.jar &
FARMER_PID=$!
cd ../..

echo "Starting Disease Service..."
cd BackEnd/disease-service
./mvnw clean package -DskipTests > /dev/null
java -jar target/disease-service-0.0.1-SNAPSHOT.jar &
DISEASE_PID=$!
cd ../..

echo "Starting Python AI Service..."
cd BackEnd/disease-ai-service
source .venv/bin/activate
uvicorn api.main:app --host 0.0.0.0 --port 8090 &
AI_PID=$!
cd ../..

echo "All services started."
echo "EUREKA_PID=$EUREKA_PID" > pids.txt
echo "GATEWAY_PID=$GATEWAY_PID" >> pids.txt
echo "USER_PID=$USER_PID" >> pids.txt
echo "FARMER_PID=$FARMER_PID" >> pids.txt
echo "DISEASE_PID=$DISEASE_PID" >> pids.txt
echo "AI_PID=$AI_PID" >> pids.txt
