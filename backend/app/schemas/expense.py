
from pydantic import BaseModel, Field
from datetime import date, datetime
from typing import Optional


class ExpenseCreate(BaseModel):
    title: str = Field(..., min_length=1)
    amount: float = Field(..., gt=0)
    category: str
    note: Optional[str] = None
    date: date


class ExpenseUpdate(BaseModel):
    title: Optional[str] = None
    amount: Optional[float] = None
    category: Optional[str] = None
    note: Optional[str] = None
    date: Optional[date] = None


class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: float
    category: str
    note: Optional[str]
    date: date
    created_at: datetime

    class Config:
        from_attributes = True
