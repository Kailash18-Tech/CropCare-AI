# CropCare AI

CropCare AI is a full-stack smart agriculture platform combining a **React + Vite** frontend, **Spring Boot microservices**, and a **FastAPI + TensorFlow EfficientNetB0** crop disease-detection service.

---

## Architecture & Services

| Service | Tech / Framework | Port | Database / Integration |
|---|---|---:|---|
| `FrontEnd/` | React 19 + Vite 8 | `5173` | Calls API Gateway (`http://localhost:9090/api`) |
| `BackEnd/eureka-server/` | Spring Boot 4.1.0 / Netflix Eureka | `8761` | Service registry |
| `BackEnd/api-gateway/` | Spring Cloud Gateway (WebFlux) | `9090` | JWT verification, CORS, `lb://` routing |
| `BackEnd/auth-service/` | Spring Boot 3.5.3 + Security + JWT | `8081` | Oracle DB (`FREEPDB1`) |
| `BackEnd/user-service/` | Spring Boot 3.5.3 | `8082` | Oracle DB (`FREEPDB1`) |
| `BackEnd/farmer-service/` | Spring Boot 3.5.3 | `8083` | Oracle DB (`FREEPDB1`) |
| `BackEnd/disease-service/` | Spring Boot 3.5.3 | `8084` | Oracle DB (`FREEPDB1`) + AI service (`:8090`) |
| `BackEnd/soil-service/` | Spring Boot 3.5.3 | `8085` | Oracle DB (`FREEPDB1`) |
| `BackEnd/seedlab-service/` | Spring Boot 3.5.3 (`seed-lab-service`) | `8086` | Oracle DB (`FREEPDB1`) |
| `BackEnd/scheme-service/` | Spring Boot 3.5.3 | `8087` | Oracle DB (`FREEPDB1`) |
| `BackEnd/notification-service/` | Spring Boot 3.3.5 (Java 17) | `8088` | MongoDB (`cropcare_notification_db`) |
| `BackEnd/report-service/` | Spring Boot 3.5.3 | `8089` | Oracle DB (`FREEPDB1`) |
| `BackEnd/disease-ai-service/` | Python FastAPI + TensorFlow 2.20.0 | `8090` | EfficientNetB0 (`models/model.keras`) |
| `BackEnd/weather-service/` | Spring Boot 3.5.3 + OpenFeign | `8091` | Open-Meteo & Geocoding APIs (no API key) |
| `BackEnd/mandi-service/` | Spring Boot 3.5.3 | `8092` | Oracle DB (`FREEPDB1`) |
| `BackEnd/admin-officer-service/` | Spring Boot 4.1.0 | — | Empty scaffold (not started or routed) |

---

## Prerequisites

- **Java:** **JDK 21 LTS** (13 services target Java 21; `notification-service` targets Java 17, which JDK 21 builds/runs).
- **Maven:** Not required globally—each Spring Boot service includes Maven Wrapper (`mvnw` / `mvnw.cmd`, Maven `3.9.16`). Internet access is needed on first run to fetch Maven & dependencies.
- **Node.js & npm:** **Node.js `^20.19.0 || >=22.12.0`** (required by Vite 8; developed with Node `26.3.1` / npm `11.16.0`).
- **Python:** **Python 3.10–3.12 (64-bit)** recommended on Windows 11 (developed on macOS Python `3.9.6`; TensorFlow `2.20.0` supports Python `3.9–3.13` and does **not** support Python `3.14`). On Windows 11, ensure **Microsoft Visual C++ Redistributable (x64)** is installed.
- **Databases:**
  - **Oracle Database 21c / 23ai Free** listening on `localhost:1521/FREEPDB1` with schema/user `cropcare`.
  - **MongoDB Community Server** listening on `localhost:27017` (uses database `cropcare_notification_db`).

---

## Environment Configuration (Required Before Running)

1. Copy the root environment template to `.env` (never commit `.env`):
   ```powershell
   # Windows PowerShell
   Copy-Item .env.example .env
   ```
   ```bash
   # macOS / Linux
   cp .env.example .env
   ```
2. Edit `.env` and fill in your local values:
   - `CROPCARE_DB_URL` (default: `jdbc:oracle:thin:@localhost:1521/FREEPDB1`)
   - `CROPCARE_DB_DSN` (default: `localhost:1521/FREEPDB1` for Python DB helper scripts)
   - `CROPCARE_DB_USERNAME` (default: `cropcare`)
   - `CROPCARE_DB_PASSWORD` (**required** Oracle password for `cropcare`)
   - `CROPCARE_MONGO_URI` (default: `mongodb://localhost:27017/cropcare_notification_db`)
   - `CROPCARE_JWT_SECRET` (**required** shared HMAC secret across `api-gateway`, `auth-service`, `weather-service`; >= 64 characters recommended)
   - `CROPCARE_SEED_ADMIN_PASSWORD`, `CROPCARE_SEED_OFFICER_PASSWORD`, `CROPCARE_SEED_FARMER_PASSWORD` (passwords for `auth-service` `DataSeeder` in local `.env`; leave blank to skip seeding)
   - `CROPCARE_TEST_*` variables (used by local Python/shell integration tests; note `CROPCARE_TEST_WEATHER_EMAIL` used by `BackEnd/test_weather.sh` must correspond to a registered account in the database—you can set it to `farmer@cropcare.com` if using the seeded accounts)
   - `CROPCARE_RICE_SRC_DIR` and `CROPCARE_WHEAT_SRC_DIR` *(optional)* — override source folder paths for `BackEnd/disease-ai-service/scripts/copy_rice_dataset.py` and `copy_wheat_dataset.py` (defaulting to `~/Downloads/RiceLeafsDisease` and `~/Downloads/data`)
3. *(Optional)* Configure the frontend API URL via `FrontEnd/.env.example`:
   ```powershell
   Copy-Item FrontEnd\.env.example FrontEnd\.env
   ```
   Set `VITE_API_BASE_URL` in `FrontEnd/.env` (defaults to `http://localhost:9090/api` in `FrontEnd/.env.example` and `FrontEnd/src/api/axiosConfig.js` if omitted).

> Spring Boot services import `.env` automatically via `spring.config.import=optional:file:...`. Shell scripts and Python test helpers also read `.env` automatically.

### Seeded Development Accounts

When `auth-service` and `user-service` start with the seed password variables configured in your local `.env`, `DataSeeder` creates these development accounts:

| Role | Email | Password Source in Local `.env` |
|---|---|---|
| `ADMIN` | `admin@cropcare.com` | `CROPCARE_SEED_ADMIN_PASSWORD` |
| `OFFICER` | `officer@cropcare.com` | `CROPCARE_SEED_OFFICER_PASSWORD` |
| `FARMER` | `farmer@cropcare.com` | `CROPCARE_SEED_FARMER_PASSWORD` |

---

## Database Setup Checklist

1. **Oracle Database (`FREEPDB1`):**
   - Start Oracle Database and verify `localhost:1521/FREEPDB1` is reachable.
   - Ensure the `cropcare` user exists with `CONNECT, RESOURCE` (and tablespace quota) matching `CROPCARE_DB_USERNAME` / `CROPCARE_DB_PASSWORD` in `.env`.
   - JPA `hibernate.ddl-auto=update` creates tables automatically on startup; `disease-service` and `mandi-service` run `data.sql`, and `auth-service`, `user-service`, `scheme-service`, and `seedlab-service` run `DataSeeder` on boot.
   - Start `auth-service` before `user-service` on a fresh database because `user-service`'s `DataSeeder` looks up user IDs from `USER_CREDENTIALS`.
2. **MongoDB:**
   - Start MongoDB on `localhost:27017`; `cropcare_notification_db` is created automatically on first write.

---

## Service Startup Order

1. `eureka-server` (`8761`) — wait until Eureka dashboard responds
2. Core & domain services (`auth-service`, `user-service`, `farmer-service`, `disease-service`, `soil-service`, `seedlab-service`, `scheme-service`, `notification-service`, `report-service`, `weather-service`, `mandi-service`)
3. `api-gateway` (`9090`)
4. `disease-ai-service` (`8090`)
5. `FrontEnd` (`5173`)

---

## Windows 11 Setup & Run Instructions

> Enable long paths (`git config --global core.longpaths true`) and clone into a short directory path (e.g., `C:\dev`) to avoid Windows path-length limits.

### 1. Clone the Repository and Configure `.env`
```powershell
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd CropCareApplication
Copy-Item .env.example .env
```
Edit `.env` with your local Oracle password, JWT secret, and optional seed/test passwords.

### 2. Set Up the Python AI Service
```powershell
cd BackEnd\disease-ai-service
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\pip.exe install -r requirements.txt
```
Verify `models\model.keras` and `models\model_metadata.json` are present (tracked in Git).

### 3. Set Up the Frontend
```powershell
cd ..\..\FrontEnd
npm install
```

### 4. Start Backend + AI Service (and optionally Frontend)
From the repository root:
```powershell
# Start all 13 active Java microservices + Python AI service
.\start_services.ps1

# Or include the Vite frontend dev server too:
.\start_services.ps1 -IncludeFrontend

# On subsequent runs when JARs are already built:
.\start_services.ps1 -SkipBuild -IncludeFrontend
```
If PowerShell blocks script execution, run:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

---

## macOS Setup & Run Instructions

- Ensure `.env` exists at the repository root (copied from `.env.example`).
- To start the core backend subset + AI service via the original launcher:
  ```bash
  ./start_services.sh
  ```
- To start additional microservices (`auth-service`, `soil-service`, `seedlab-service`, `scheme-service`, `notification-service`, `report-service`, `weather-service`, `mandi-service`), run `./mvnw spring-boot:run` inside each service directory.
- To start the frontend:
  ```bash
  cd FrontEnd
  npm install
  npm run dev
  ```

---

## AI Model & Dataset Notes

- **Inference:** `BackEnd/disease-ai-service/api/main.py` loads `models/model.keras` and `models/model_metadata.json` at startup (`5` classes: `Healthy`, `Rice Blast`, `Tomato Early Blight`, `Tomato Late Blight`, `Wheat Rust`).
- **Datasets:** Raw and processed image datasets (`BackEnd/disease-ai-service/dataset/raw/` and `dataset/processed/`, ~7.1 GB) are excluded from GitHub via `.gitignore`. See `BackEnd/disease-ai-service/dataset/DOWNLOAD_INSTRUCTIONS.md` and `DATASET_SOURCES.md` if you need to re-download datasets to retrain via `training/data_prep.py` and `training/train.py`.
- **Dataset Ingestion Scripts:** If preparing raw datasets manually with `scripts/copy_rice_dataset.py` or `scripts/copy_wheat_dataset.py`, set optional `CROPCARE_RICE_SRC_DIR` and `CROPCARE_WHEAT_SRC_DIR` shell environment variables if your downloaded folders are outside `~/Downloads/`.
