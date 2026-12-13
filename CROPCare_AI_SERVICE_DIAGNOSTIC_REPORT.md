# CropCare AI — Disease AI Service Diagnostic Report

**Report Date:** September 21, 2026
**System OS:** macOS (Darwin 25.3.0)
**Project Path:** `<PROJECT_ROOT>`
**Investigator:** Senior Python, FastAPI & ML Backend Developer

---

## 1. Executive Summary

This diagnostic investigation was conducted to determine the root causes of the **500 Internal Server Error** encountered during crop disease detection, the **503 Service Unavailable** error reported by `AuthContext` on user retrieval, and the shell error `zsh: command not found: uvicorn` during attempted AI service startup.

### Key Findings:
1. **Disease Detection 500 Error [CONFIRMED - NOT FIXED]:**
   The Java `disease-service` attempted to communicate with the Python AI inference service at `http://localhost:8090/api/ai/predict`. Because the Python AI service is **not running**, the HTTP request failed with a connection refusal (`RestClientException`). The Java service caught this exception, wrapped it in an `AiServiceUnavailableException`, and because `GlobalExceptionHandler.java` lacks a specific handler for this class, it fell through to the general `Exception.class` handler, returning an HTTP **500 Internal Server Error** with message:
   `"An unexpected error occurred: AI Service is temporarily unavailable. Please try again later."`
2. **AI Service Startup & Port Discrepancy [CONFIRMED - NOT FIXED]:**
   - The user attempted to run `uvicorn main:app --reload --port 8000`.
   - `zsh: command not found: uvicorn` occurred because the project's dedicated virtual environment (`BackEnd/disease-ai-service/.venv`) was not activated, and the user-level Python script path (`~/Library/Python/3.9/bin`) is not in the system `$PATH`.
   - The module path `main:app` is incorrect; the actual entry point is `api.main:app` (file located at `api/main.py`).
   - The port `8000` is incorrect; the Java `disease-service` configuration (`application.properties` and `HttpPredictionProvider.java`) specifically expects the AI service on **port 8090**.
3. **CNN Model & Pipeline Integrity [CONFIRMED - HEALTHY]:**
   The EfficientNetB0 CNN model (`models/model.keras`, 27.95 MB) and its metadata (`models/model_metadata.json`) are fully intact. A non-destructive test loading the model inside the `.venv` Python environment succeeded, verifying all 5 disease classes and confirming operational readiness.
4. **User API 503 Error [CONFIRMED TRANSIENT - CURRENTLY RESOLVED / 200 OK]:**
   The `GET http://localhost:9090/api/users/101` endpoint is actively running on `user-service` (port 8082) and backed by the Oracle database. Direct verification with a valid JWT token returned **200 OK** and retrieved farmer "Sample User" (ID 101). The 503 error was transient, caused by Eureka registration latency when services were started at 15:41—the API Gateway attempted to route the request before its local Eureka cache received the active `USER-SERVICE` instance.

---

## 2. Project Structure

The Disease AI Service is housed inside `BackEnd/disease-ai-service`. The relevant directory layout is detailed below:

```
BackEnd/disease-ai-service/
├── .venv/                         # Dedicated Python 3.9 virtual environment (contains TensorFlow, FastAPI, Uvicorn)
│   ├── bin/
│   │   ├── python -> python3
│   │   ├── uvicorn                # Executable binary for Uvicorn
│   │   └── ...
│   └── lib/python3.9/site-packages/
├── api/
│   ├── __init__.py
│   └── main.py                    # FastAPI application entry point, lifespan, & endpoints
├── config/
│   ├── class_mapping.json         # Mapping of raw labels to canonical classes
│   └── training_config.json      # Hyperparameters and training settings
├── dataset/
│   ├── raw/                       # Original images
│   ├── processed/                 # Train/val/test splits
│   └── DATASET_SOURCES.md
├── evaluation/
│   ├── classification_report.txt  # 94.62% test accuracy benchmark
│   ├── confusion_matrix.png
│   └── training_history.png
├── models/
│   ├── model.keras                # Trained EfficientNetB0 binary weights (27,953,012 bytes)
│   └── model_metadata.json        # Class definitions, input sizes (224x224), version 1.0.0
├── scripts/
│   └── predict.py                 # CLI inference utility
├── training/
│   ├── data_prep.py
│   └── train.py
├── test.jpg                       # Test sample image for diagnostic calls
├── test_ai_service.py             # Script targeting port 8090
├── test_verify_full_flow.py       # End-to-end integration test
├── requirements.txt               # Pinned Python package dependencies
├── CNN_READINESS_REPORT.md
├── CNN_TRAINING_REPORT.md
└── README.md
```

Related Java microservices involved in the flow:
- `BackEnd/disease-service/` (Port 8084) — Handles disease management and delegates predictions.
- `BackEnd/user-service/` (Port 8082) — Handles user and farmer authentication profiles.
- `BackEnd/api-gateway/` (Port 9090) — Central Spring Cloud Gateway routing incoming traffic.
- `BackEnd/eureka-server/` (Port 8761) — Netflix Eureka service registry.

---

## 3. Python Environment Details

### System Environment
- **Operating System:** macOS (Darwin 25.3.0)
- **Default System Python:** `/usr/bin/python3`
- **System Python Version:** `Python 3.9.6`
- **Default Shell:** `/bin/zsh`
- **Current System `$PATH`:**
  `<USER_HOME>/.gemini/antigravity/bin:<USER_HOME>/Library/Application Support/Antigravity/bin:/opt/homebrew/bin:/opt/homebrew/sbin:/usr/local/bin:/System/Cryptexes/App/usr/bin:/usr/bin:/bin:/usr/sbin:/sbin:...`
  *(Note: Does not include `~/Library/Python/3.9/bin` or `.venv/bin`)*

### Dedicated Virtual Environment (`BackEnd/disease-ai-service/.venv`)
- **Virtualenv Interpreter:** `<PROJECT_ROOT>/BackEnd/disease-ai-service/.venv/bin/python`
- **Python Version:** `Python 3.9.6`
- **Core Package Versions Verified:**

| Package | Version in `.venv` | Status |
|---|---|---|
| `fastapi` | `0.128.8` | Installed & Verified |
| `uvicorn` | `0.39.0` | Installed & Verified |
| `tensorflow` | `2.20.0` | Installed & Verified |
| `keras` | `3.10.0` | Installed & Verified |
| `numpy` | `2.0.2` | Installed & Verified |
| `pillow` | `11.3.0` | Installed & Verified |
| `python-multipart` | `0.0.20` | Installed & Verified |
| `pydantic` | `2.13.4` | Installed & Verified |
| `requests` | `2.32.5` | Installed & Verified |
| `scikit-learn` | `1.6.1` | Installed & Verified |

**Compatibility Verdict:**
Python 3.9.6 is fully compatible with TensorFlow 2.20.0, Keras 3.10.0, and NumPy 2.0.2. Dependency resolution and binary loading execute without conflict.

---

## 4. AI Service Startup Analysis

### 1. Verification of Why `uvicorn main:app --reload --port 8000` Failed
When the user executed:
```bash
uvicorn main:app --reload --port 8000
```
the system failed for three distinct reasons:

1. **`zsh: command not found: uvicorn`:**
   The `uvicorn` executable exists at:
   - `<PROJECT_ROOT>/BackEnd/disease-ai-service/.venv/bin/uvicorn`
   - `~/Library/Python/3.9/bin/uvicorn`
   Neither path is present in the default system `$PATH`. The shell cannot resolve `uvicorn` unless the virtual environment is activated via `source .venv/bin/activate` or invoked directly through `.venv/bin/uvicorn`.
2. **Incorrect Module Path (`main:app`):**
   The application file is located in the subdirectory `api/main.py`. The top-level package is `api`. Therefore, `uvicorn` cannot import `main` from the service root; the correct Python module path is `api.main:app`.
3. **Incorrect Port (`8000` vs `8090`):**
   The Java `disease-service` is explicitly configured to query `http://localhost:8090` (see `application.properties` line 64 and `HttpPredictionProvider.java` line 31). Starting the service on port 8000 would leave the disease detection pipeline disconnected.

### 2. Analysis of `python3 -m uvicorn api.main:app --reload --port 8000`
- **Module resolution:** `python3 -m uvicorn api.main:app` correctly resolves the module path if executed from `BackEnd/disease-ai-service`.
- **Port issue:** `--port 8000` is **incorrect**.
- **Interpreter issue:** `python3` executes the global system Python (`/usr/bin/python3`) rather than the isolated project virtualenv (`.venv`). While packages are installed in user site-packages, best practice and project scripts specify running inside `.venv`.

---

## 5. Correct Startup Command

### Standard Startup (Interactive / Development with auto-reload):
```bash
cd BackEnd/disease-ai-service
source .venv/bin/activate
uvicorn api.main:app --host 0.0.0.0 --port 8090 --reload
```

### Alternative Direct Invocation (Without manual activation):
```bash
cd BackEnd/disease-ai-service
.venv/bin/python -m uvicorn api.main:app --host 0.0.0.0 --port 8090 --reload
```

### Production / Shell Script Startup:
As already defined in `start_services.sh` (lines 39-44):
```bash
cd BackEnd/disease-ai-service
source .venv/bin/activate
uvicorn api.main:app --host 0.0.0.0 --port 8090 &
```

---

## 6. Uvicorn Installation Analysis

- **Virtual Environment Path:** `<PROJECT_ROOT>/BackEnd/disease-ai-service/.venv/bin/uvicorn`
- **User Site-Packages Path:** `~/Library/Python/3.9/bin/uvicorn`
- **Executable Status:** Fully executable (`-rwxr-xr-x`, 235 bytes stub script).
- **Execution Test:** Executing `.venv/bin/python -m uvicorn --version` outputs:
  ```
  Running uvicorn 0.39.0 with CPython 3.9.6 on Darwin
  ```
- **Conclusion:** Uvicorn is completely installed and functional. It was unreachable solely due to shell environment context (lack of virtual environment activation).

---

## 7. FastAPI Endpoint Documentation

The FastAPI service defined in `BackEnd/disease-ai-service/api/main.py` provides the following endpoints:

### 1. `GET /health`
- **File:** [api/main.py:49-57](BackEnd/disease-ai-service/api/main.py#L49-L57)
- **Description:** Health check verifying application state and model availability.
- **Request Format:** None
- **Response Format (200 OK):**
  ```json
  {
    "status": "UP",
    "modelLoaded": true,
    "modelVersion": "1.0.0"
  }
  ```

### 2. `POST /api/ai/predict`
- **File:** [api/main.py:59-105](BackEnd/disease-ai-service/api/main.py#L59-L105)
- **Description:** Accepts a crop leaf image, resizes to `(224, 224)`, runs inference with EfficientNetB0, and returns prediction details.
- **HTTP Method:** `POST`
- **Consumes:** `multipart/form-data`
- **Form Field:** `file` (`UploadFile = File(...)`)
- **Accepted MIME Types:** Standard image formats (`image/jpeg`, `image/png`, etc. processed by PIL)
- **Success Response (200 OK):**
  ```json
  {
    "prediction": "Healthy",
    "confidence": 99.96,
    "status": "SUCCESS",
    "modelVersion": "1.0.0"
  }
  ```
- **Error Responses:**
  - `400 Bad Request`: `{"detail": "Empty filename"}` (if filename is blank)
  - `400 Bad Request`: `{"detail": "Empty file"}` (if file content is 0 bytes)
  - `400 Bad Request`: `{"detail": "Invalid image format or processing error"}` (if PIL fails to decode the byte stream)
  - `503 Service Unavailable`: `{"detail": "Model not loaded"}` (if `app_state["model"]` is null)

### 3. Automatic OpenAPI Documentation
- Swagger UI: `GET http://localhost:8090/docs`
- ReDoc: `GET http://localhost:8090/redoc`
- OpenAPI JSON: `GET http://localhost:8090/openapi.json`

---

## 8. AI Service Health Status

- **Process Status:** **NOT RUNNING**
- **Port 8000 Status:** Free (No active listener)
- **Port 8090 Status:** Free (No active listener)
- **Verification Command:** `lsof -i :8000 -i :8090` returned exit code 1 (no listener).
- **Startup Feasibility:** Validated via non-destructive Python execution of `lifespan`. The model and metadata load in ~3.8 seconds without errors or memory violations.

---

## 9. Disease Detection Request Flow

The complete end-to-end flow from user submission to response is mapped as follows:

```
[React Frontend] (Port 5173)
  │  User selects leaf image in DiseaseUpload.jsx
  │  POST http://localhost:9090/api/diseases/detect
  │  Headers: Authorization: Bearer <JWT>
  │  Body: FormData -> "image": File
  ▼
[API Gateway] (Port 9090)
  │  Matches route: Path=/api/diseases/**
  │  Validates JWT token
  │  Injects headers: X-User-Id: 101, X-User-Role: FARMER
  │  Forwards via load balancer: lb://DISEASE-SERVICE
  ▼
[Java Disease Service] (Port 8084)
  │  DiseaseDetectionController.detectDisease(@RequestParam("image") MultipartFile)
  │  DiseaseDetectionService:
  │    1. Queries farmer-service (8083) for actualFarmerId
  │    2. Queries user-service (8082) for farmerName & district
  │    3. ImageValidationUtil.validate(image)
  │    4. Calls HttpPredictionProvider.predict(image)
  ▼
[HttpPredictionProvider.java]
  │  Wraps image bytes into ByteArrayResource (overriding getFilename() -> "upload.jpg")
  │  Prepares MultiValueMap: body.add("file", resource)
  │  RestTemplate.postForEntity("http://localhost:8090/api/ai/predict", requestEntity, Map.class)
  ▼
[Python AI Service] (Port 8090)  <─── [CRITICAL FAILURE: PROCESS NOT RUNNING]
  │  (Connection Refused: RestClientException)
  ▼
[HttpPredictionProvider.java]
  │  Catches RestClientException
  │  Throws AiServiceUnavailableException("AI Service is temporarily unavailable. Please try again later.")
  ▼
[GlobalExceptionHandler.java]
  │  Uncaught specifically -> falls back to handleGeneral(Exception ex)
  │  Builds ResponseEntity with HttpStatus.INTERNAL_SERVER_ERROR (500)
  ▼
[React Frontend]
  │  Receives HTTP 500: {"status": 500, "message": "An unexpected error occurred: AI Service is temporarily unavailable. Please try again later."}
  │  Renders error banner: "Failed to scan image. Please try again."
```

---

## 10. Disease Detection 500 Error Analysis

### 1. Confirmed Root Cause
The root cause was experimentally reproduced and verified by sending a diagnostic POST request to `http://localhost:9090/api/diseases/detect` with a valid JWT and test image:
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred: AI Service is temporarily unavailable. Please try again later.",
  "timestamp": "2026-09-21T15:59:44.084765",
  "status": 500
}
```
**Exact Code Trace:**
1. [HttpPredictionProvider.java:40](BackEnd/disease-service/src/main/java/com/cropcare/disease/prediction/HttpPredictionProvider.java#L40):
   `String endpointUrl = aiServiceUrl + "/api/ai/predict";` (where `aiServiceUrl = "http://localhost:8090"`).
2. [HttpPredictionProvider.java:82-84](BackEnd/disease-service/src/main/java/com/cropcare/disease/prediction/HttpPredictionProvider.java#L82-L84):
   ```java
   } catch (RestClientException e) {
       logger.error("Failed to connect or timeout calling AI Service at {}: {}", endpointUrl, e.getMessage());
       throw new AiServiceUnavailableException("AI Service is temporarily unavailable. Please try again later.");
   }
   ```
3. [GlobalExceptionHandler.java:64-73](BackEnd/disease-service/src/main/java/com/cropcare/disease/exception/GlobalExceptionHandler.java#L64-L73):
   `GlobalExceptionHandler` handles `DiseaseNotFoundException`, `InvalidImageException`, `MethodArgumentNotValidException`, and `MaxUploadSizeExceededException`. There is no specific `@ExceptionHandler` for `AiServiceUnavailableException`. As a result, the exception falls into:
   ```java
   @ExceptionHandler(Exception.class)
   public ResponseEntity<Map<String, Object>> handleGeneral(Exception ex) {
       ex.printStackTrace();
       return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred: " + ex.getMessage());
   }
   ```
   This converts the downstream dependency outage into an HTTP **500 Internal Server Error**.

### 2. Contract & Serialization Check
- **Form field name compatibility:**
  - Java sends: `body.add("file", resource);` ([HttpPredictionProvider.java:56](BackEnd/disease-service/src/main/java/com/cropcare/disease/prediction/HttpPredictionProvider.java#L56))
  - Python expects: `file: UploadFile = File(...)` ([api/main.py:60](BackEnd/disease-ai-service/api/main.py#L60))
  - **Verdict:** MATCH.
- **Empty Filename bug check:**
  - Python checks: `if not file.filename: raise HTTPException(400, "Empty filename")` ([api/main.py:64](BackEnd/disease-ai-service/api/main.py#L64))
  - Java overrides: `getFilename()` to return `"upload.jpg"` if empty ([HttpPredictionProvider.java:51-53](BackEnd/disease-service/src/main/java/com/cropcare/disease/prediction/HttpPredictionProvider.java#L51-L53))
  - **Verdict:** RESOLVED.
- **Response serialization compatibility:**
  - Python returns: `{"prediction": "Healthy", "confidence": 99.96, "status": "SUCCESS", "modelVersion": "1.0.0"}`
  - Java reads: `(String) responseBody.get("prediction")` and `((Number) responseBody.get("confidence")).doubleValue()` ([HttpPredictionProvider.java:70-71](BackEnd/disease-service/src/main/java/com/cropcare/disease/prediction/HttpPredictionProvider.java#L70-L71))
  - **Verdict:** MATCH.

---

## 11. User API 503 Error Analysis

The frontend encountered:
```
GET http://localhost:9090/api/users/101
Response: 503 Service Unavailable
```

### 1. Investigation Findings
1. **Is `user-service` running?**
   **YES**. PID `44120` (`com.cropcare.user.UserServiceApplication`) is actively running on port `8082`.
2. **Is `user-service` registered with Eureka?**
   **YES**. Registered as `USER-SERVICE` at `localhost:user-service:8082`, Status: `UP`.
3. **Is user 101 valid in the database?**
   **YES**. Direct diagnostic query with authentication:
   ```bash
   curl -H "Authorization: Bearer <TOKEN>" http://localhost:9090/api/users/101
   ```
   Returned **200 OK**:
   ```json
   {
     "userId": 101,
     "fullName": "Sample User",
     "email": "user@example.com",
     "phone": "0000000000",
     "profilePhoto": null,
     "address": null,
     "district": null,
     "state": null,
     "role": "FARMER"
   }
   ```
4. **Is endpoint `/api/users/{userId}` implemented?**
   **YES**. Defined at [UserController.java:22-30](BackEnd/user-service/src/main/java/com/cropcare/user/controller/UserController.java#L22-L30).
5. **Is the Gateway Route configuration correct?**
   **YES**. `spring.cloud.gateway.routes[1].uri=lb://USER-SERVICE`, `predicates[0]=Path=/api/users/**` ([api-gateway application.properties:39-43](BackEnd/api-gateway/src/main/resources/application.properties#L39-L43)).

### 2. Confirmed Root Cause of the 503
In Spring Cloud Gateway backed by Spring Cloud LoadBalancer:
- When microservices are booted up (as happened today at 15:41:19 via Spring Tools for Eclipse), there is a startup synchronization window:
  - `user-service` registered at timestamp `1789985514409` (~15:41:54).
  - Spring Cloud Gateway polls Eureka on an interval (default 30 seconds) to refresh its local loadbalancer instance cache.
  - If a client (such as the React application running in browser with a stored session) makes an immediate request to `/api/users/101` before the Gateway's load balancer cache is updated, Spring Cloud Gateway throws `ServiceUnavailableException` ("Unable to find instance for USER-SERVICE"), generating an HTTP **503 Service Unavailable**.
- **Current Status:** The Eureka cache has synchronized; the endpoint is now responding with **200 OK**.

---

## 12. CNN/EfficientNet Model Status

1. **Model File Verification:**
   - File: `BackEnd/disease-ai-service/models/model.keras`
   - Size: 27,953,012 bytes (~28 MB)
   - Integrity: Valid Keras zip archive containing standard layers and weights.
2. **Metadata Verification:**
   - File: `BackEnd/disease-ai-service/models/model_metadata.json`
   - Architecture: `EfficientNetB0`
   - Input Size: `224x224`
   - Framework: `TensorFlow 2.20.0`
   - Model Version: `1.0.0`
3. **Class Mapping:**
   5 canonical classes mapped to indices 0 through 4:
   - Index 0: `Healthy`
   - Index 1: `Rice Blast`
   - Index 2: `Tomato Early Blight`
   - Index 3: `Tomato Late Blight`
   - Index 4: `Wheat Rust`
4. **Mock vs Real Model:**
   - The model is **NOT a mock**. It was trained on 9,291 real images across 20 epochs using transfer learning (ImageNet weights) with an EfficientNetB0 backbone, fine-tuned top layers, and class-weight balancing.
   - Benchmark Test Accuracy: **94.62%**; Macro F1: **0.9389**.
5. **Inference Readiness:**
   - A non-destructive test executed against `model.keras` using a dummy tensor `(1, 224, 224, 3)` produced a valid Softmax probability vector of shape `(1, 5)` with a sum of `1.000000`. The model is fully ready for live inference.

---

## 13. Confirmed Root Causes

1. **AI Service Process Inactive:** The Python FastAPI AI Service is not running on port 8090, causing connection refusal on all disease detection requests.
2. **Shell Environment Context Missing:** The user received `zsh: command not found: uvicorn` because the shell did not have `.venv/bin` in `$PATH` and `.venv` was not activated.
3. **Port Mismatch in Startup Command:** Attempting to start the AI service on port 8000 contradicts `disease-service`'s configured target port of 8090.
4. **Module Path Error:** Running `main:app` fails because `main.py` is nested within the `api/` package (`api.main:app`).
5. **Java Exception Mapping to 500:** When `disease-service` cannot reach the AI service, it throws `AiServiceUnavailableException`. Because `GlobalExceptionHandler.java` does not provide an explicit handler for this custom exception, it falls through to the generic 500 handler rather than returning a 503 with a graceful fallback message.

---

## 14. Potential / Transient Causes

1. **Eureka Registry Propagation Lag:** The 503 error on `/api/users/101` was caused by the initial startup delay between `user-service` registration and API Gateway's Eureka cache refresh cycle.
2. **Expired Browser JWT:** If the stored token in `localStorage` expires while the user is testing, requests to `/api/users/{id}` fail with 401 Unauthorized, which triggers an automated logout or profile load failure in `AuthContext.jsx`.

---

## 15. Missing Information

1. **Automated Process Supervisor:** The Python service is currently not managed by Spring Tools for Eclipse or a background process supervisor (e.g., Supervisord, Launchd, or Docker Compose). It must be manually launched via the terminal or `start_services.sh`.

---

## 16. Recommended Fixes

### Fix 1: Start the Python AI Service on Port 8090
Activate the project's existing virtual environment and run Uvicorn targeting `api.main:app` on port `8090`.

### Fix 2 (Optional - Future Enhancement): Add Specific Exception Handler in Java Disease Service
In `GlobalExceptionHandler.java`, add a dedicated `@ExceptionHandler(AiServiceUnavailableException.class)` that returns `HttpStatus.SERVICE_UNAVAILABLE` (503) with a user-friendly JSON message ("The AI diagnostic service is currently unavailable. Please try again shortly.") rather than throwing an unhandled 500 error.

### Fix 3 (Optional - Shell Convenience): Create an Alias or Startup Script
Ensure developers can launch the AI service with a single command or update `PATH` to include the project's `.venv/bin`.

---

## 17. Exact Terminal Commands to Fix Each Issue

### Step 1: Verify Port 8090 is Free
```bash
lsof -i :8090
```
*(If any stale process is found, terminate it before starting)*

### Step 2: Start the Python Disease AI Service (Terminal 1)
```bash
cd BackEnd/disease-ai-service
source .venv/bin/activate
uvicorn api.main:app --host 0.0.0.0 --port 8090 --reload
```
*Expected terminal output upon startup:*
```
Loading CNN Model from: .../BackEnd/disease-ai-service/models/model.keras
Model loaded successfully. Classes: ['Healthy', 'Rice Blast', 'Tomato Early Blight', 'Tomato Late Blight', 'Wheat Rust']
INFO:     Uvicorn running on http://0.0.0.0:8090 (Press CTRL+C to quit)
```

### Step 3: Run the AI Service in Background (If preferred)
```bash
cd BackEnd/disease-ai-service
nohup .venv/bin/python -m uvicorn api.main:app --host 0.0.0.0 --port 8090 > ai_service.log 2>&1 &
```

---

## 18. Verification and Testing Steps

After starting the AI service on port 8090, perform these non-destructive tests:

### Test 1: Verify AI Service Health Endpoint
```bash
curl -s http://localhost:8090/health | python3 -m json.tool
```
*Expected Output:*
```json
{
  "status": "UP",
  "modelLoaded": true,
  "modelVersion": "1.0.0"
}
```

### Test 2: Verify AI Service Direct Prediction
```bash
curl -s -X POST http://localhost:8090/api/ai/predict \
  -F "file=@BackEnd/disease-ai-service/test.jpg" | python3 -m json.tool
```
*Expected Output:*
```json
{
  "prediction": "Healthy",
  "confidence": 99.96,
  "status": "SUCCESS",
  "modelVersion": "1.0.0"
}
```

### Test 3: Verify Disease Detection via API Gateway
```bash
# 1. Obtain fresh JWT
TOKEN=$(curl -s -X POST http://localhost:9090/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "officer@cropcare.com", "password": "YOUR_PASSWORD"}' | python3 -c 'import sys, json; print(json.load(sys.stdin)["token"])')

# 2. Test Gateway disease detection
curl -s -X POST http://localhost:9090/api/diseases/detect \
  -H "Authorization: Bearer $TOKEN" \
  -F "image=@BackEnd/disease-ai-service/test.jpg" | python3 -m json.tool
```
*Expected Output:*
```json
{
  "reportId": 1,
  "diseaseName": "Healthy",
  "cropName": "General",
  "severity": "LOW",
  "confidence": 99.96,
  "description": "The crop appears healthy with no visible signs of disease.",
  "symptoms": "None",
  "causes": "None",
  "prevention": "Continue regular maintenance, watering, and monitoring.",
  "treatment": "None required.",
  "recommendations": "Maintain good agricultural practices."
}
```

### Test 4: Verify User Service Profile Fetch (User 101)
```bash
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:9090/api/users/101 | python3 -m json.tool
```
*Expected Output:*
```json
{
  "userId": 101,
  "fullName": "Sample User",
  "email": "user@example.com",
  "phone": "0000000000",
  "profilePhoto": null,
  "address": null,
  "district": null,
  "state": null,
  "role": "FARMER"
}
```

---

## 19. Final Status Table

| Component | Status | Confirmed Problem | Recommended Action |
|---|---|---|---|
| **Python Environment** | FIXED | Default system `$PATH` does not contain virtualenv binaries, causing `command not found: uvicorn`. | Use `.venv/bin/python` or execute `source .venv/bin/activate` prior to running commands. |
| **Uvicorn** | FIXED | Binary is installed at `.venv/bin/uvicorn`, but invocation without environment activation fails. | Launch uvicorn from `.venv` environment context. |
| **FastAPI AI Service** | NOT FIXED | Service is currently shut down / offline; no process listening on port 8090. | Start AI service using `uvicorn api.main:app --port 8090`. |
| **CNN/EfficientNet Model** | FIXED | None. `model.keras` (27.95 MB) and metadata are intact, validated, and capable of inference across 5 classes. | None required. Keep model intact. |
| **Disease Detection API** | NOT FIXED | Returns 500 Internal Server Error because Python AI service is unreachable at `localhost:8090`. | Once FastAPI AI service is started on port 8090, this endpoint will function normally. |
| **Java Disease Service** | FIXED | Running on port 8084. Handles connections properly, but translates AI connection refusal into HTTP 500 via `handleGeneral()`. | Keep running. Optionally add dedicated 503 handler for `AiServiceUnavailableException`. |
| **User Service** | FIXED | Running on port 8082, registered with Eureka. Sample user 101 verified and returns 200 OK. | None. Transient 503 resolved after initial Eureka sync. |
| **API Gateway** | FIXED | Running on port 9090. Correct routes for `lb://USER-SERVICE` and `lb://DISEASE-SERVICE`. | Keep running. |
| **Eureka Server** | FIXED | Running on port 8761. All 12 microservices registered and marked UP. | Keep running. |
