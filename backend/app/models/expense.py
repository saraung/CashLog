
from sqlalchemy import Column, Integer, String, Float, Date, DateTime
from datetime import datetime

from app.core.database import Base


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    category = Column(String, nullable=False)
    note = Column(String, nullable=True)
    date = Column(Date, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)

