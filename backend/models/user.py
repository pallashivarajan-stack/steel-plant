from pydantic import BaseModel


class User(BaseModel):
    user_id: str
    name: str
    email: str
    role: str
    department: str


class UserLogin(BaseModel):
    user_id: str
    password: str
