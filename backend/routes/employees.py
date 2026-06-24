from fastapi import APIRouter

router = APIRouter(prefix="/api/employees", tags=["employees"])


@router.get("")
def list_employees():
    from database.db import users_db

    employees = [
        {k: v for k, v in u.items() if k != "password"}
        for u in users_db.values()
        if u["role"] == "employee"
    ]
    return {"employees": employees}


@router.get("/{user_id}")
def get_employee(user_id: str):
    from database.db import users_db

    u = users_db.get(user_id)
    if not u or u["role"] != "employee":
        return {"error": "Employee not found"}
    return {k: v for k, v in u.items() if k != "password"}
