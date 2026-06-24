from fastapi import APIRouter

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/dashboard")
def admin_dashboard():
    from database.db import users_db

    employees = [u for u in users_db.values() if u["role"] == "employee"]
    return {
        "total_employees": len(employees),
        "departments": len(set(e["department"] for e in employees)),
    }
