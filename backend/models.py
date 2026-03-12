from sqlalchemy import Column, Integer, String, Date, ForeignKey, Enum
from sqlalchemy.orm import relationship
from database import Base
import enum

class AttendanceStatus(enum.Enum):
    PRESENT = "Present"
    ABSENT = "Absent"

class Employee(Base):
    __tablename__ = "employees"

    id = Column(String, primary_key=True, index=True) # Employee ID is unique String
    full_name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    department = Column(String)

    attendance_records = relationship("Attendance", back_populates="employee", cascade="all, delete-orphan")

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date, index=True)
    status = Column(String) # "Present" or "Absent"
    employee_id = Column(String, ForeignKey("employees.id"))

    employee = relationship("Employee", back_populates="attendance_records")
