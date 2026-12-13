import os
import subprocess
from pathlib import Path


def _load_root_env() -> None:
    cur = Path(__file__).resolve().parent
    for parent in (cur, *cur.parents):
        env_path = parent / ".env"
        if env_path.is_file():
            for raw_line in env_path.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, value = line.split("=", 1)
                os.environ.setdefault(key.strip(), value.strip())
            break


_load_root_env()

db_user = os.environ.get("CROPCARE_DB_USERNAME") or "cropcare"
db_password = os.environ.get("CROPCARE_DB_PASSWORD")
db_dsn = os.environ.get("CROPCARE_DB_DSN") or "localhost:1521/FREEPDB1"
if not db_password:
    raise RuntimeError("Missing CROPCARE_DB_PASSWORD. Set it in .env or environment.")

sql = """
INSERT INTO DISEASES (NAME, CROP_NAME, DESCRIPTION, SYMPTOMS, CAUSES, PREVENTION, TREATMENT, RECOMMENDATIONS, DEFAULT_SEVERITY)
VALUES ('Healthy', 'General', 'The crop appears healthy with no visible signs of disease.', 'None', 'None', 'Continue regular maintenance, watering, and monitoring.', 'None required.', 'Maintain good agricultural practices.', 'LOW');
COMMIT;
"""

sql_file = Path(__file__).resolve().parent / "insert_healthy_temp.sql"
sql_file.write_text(sql, encoding="utf-8")

subprocess.run(["sqlplus", f"{db_user}/{db_password}@{db_dsn}", f"@{sql_file}"], check=False)
