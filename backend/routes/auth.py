from fastapi import APIRouter

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.get("/users")
def list_users():
    from database.db import users_db

    return {
        "users": [
            {k: v for k, v in u.items() if k != "password"}
            for u in users_db.values()
        ]
    }


@router.get("/users/{user_id}")
def get_user(user_id: str):
    from database.db import users_db

    u = users_db.get(user_id)
    if not u:
        return {"error": "User not found"}
    return {k: v for k, v in u.items() if k != "password"}
