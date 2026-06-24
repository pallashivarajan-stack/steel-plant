from pydantic import BaseModel


class Department(BaseModel):
    id: str
    name: str
    head: str
    color: str
