import cx_Oracle
from config.env_loader import get_env, require_env

db_user = get_env("CROPCARE_DB_USERNAME", "cropcare")
db_password = require_env("CROPCARE_DB_PASSWORD")
db_dsn = get_env("CROPCARE_DB_DSN", "localhost:1521/FREEPDB1")

connection = cx_Oracle.connect(db_user, db_password, db_dsn)
cursor = connection.cursor()

cursor.execute("SELECT id, district FROM DISEASE_REPORTS")
for row in cursor:
    print(row)
