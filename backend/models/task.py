from pydantic import BaseModel


class Task(BaseModel):
    id: str
    title: str
    description: str
    priority: str
    department_id: str
    assignee_id: str
    shift_id: str
    due_date: str
    est_hours: int
    status: str
    progress: int
