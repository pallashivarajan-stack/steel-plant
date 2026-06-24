from .seed import ADMIN, EMPLOYEES

users_db = {ADMIN["user_id"]: ADMIN}
for emp in EMPLOYEES:
    users_db[emp["user_id"]] = emp
