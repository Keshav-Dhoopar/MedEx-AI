from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)

    reports = relationship("Report", back_populates="user", cascade="all, delete-orphan")


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    upload_date = Column(DateTime, default=datetime.utcnow)
    filename = Column(String, nullable=False)

    user = relationship("User", back_populates="reports")
    parameters = relationship("Parameter", back_populates="report", cascade="all, delete-orphan")


class Parameter(Base):
    __tablename__ = "parameters"

    id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer, ForeignKey("reports.id"), nullable=False)
    term = Column(String, nullable=False)
    value = Column(Float, nullable=True)
    unit = Column(String, nullable=True)
    ref_range = Column(String, nullable=True)
    status = Column(String, nullable=True)  # normal | borderline | abnormal
    simple_meaning = Column(Text, nullable=True)
    why_it_matters = Column(Text, nullable=True)
    questions = Column(Text, nullable=True)  # JSON array stored as text

    report = relationship("Report", back_populates="parameters")
