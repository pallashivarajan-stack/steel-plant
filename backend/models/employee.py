from pydantic import BaseModel


class Employee(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    department_id: str
    role_id: str
    shift_id: str
    manager: str
    joined_at: str
    status: str
