from pydantic import BaseModel, EmailStr, Field
from datetime import date
from typing import List, Optional
from enum import Enum

class AttendanceStatus(str, Enum):
    PRESENT = "Present"
    ABSENT = "Absent"

class AttendanceBase(BaseModel):
    date: date
    status: AttendanceStatus

class AttendanceCreate(AttendanceBase):
    employee_id: str

class Attendance(AttendanceBase):
    id: int
    employee_id: str

    class Config:
        orm_mode = True

class EmployeeBase(BaseModel):
    id: str = Field(..., description="Unique Employee ID")
    full_name: str
    email: EmailStr
    department: str

class EmployeeCreate(EmployeeBase):
    pass

class Employee(EmployeeBase):
    attendance_records: List[Attendance] = []
    present_count: int = 0

    class Config:
        orm_mode = True

class DashboardSummary(BaseModel):
    total_employees: int
    total_present_today: int
    total_absent_today: int
