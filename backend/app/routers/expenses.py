
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date

from app.core.database import get_db
from app.schemas.expense import (
    ExpenseCreate,
    ExpenseUpdate,
    ExpenseResponse
)

from app.services.expense_service import (
    create_expense,
    get_expenses,
    get_expense_by_id,
    update_expense,
    delete_expense
)

from app.utils.summary import build_monthly_summary

router = APIRouter()


@router.post("/", response_model=ExpenseResponse)
def add_expense(
    expense: ExpenseCreate,
    db: Session = Depends(get_db)
):
    return create_expense(db, expense)


@router.get("/", response_model=list[ExpenseResponse])
def list_expenses(
    category: str = None,
    title: str = None,
    from_date: date = None,
    to_date: date = None,
    db: Session = Depends(get_db)
):
    if from_date and to_date and from_date > to_date:
        raise HTTPException(
            status_code=400,
            detail="from_date cannot be greater than to_date"
        )

    return get_expenses(
        db,
        category,
        title,
        from_date,
        to_date
    )


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_single_expense(
    expense_id: int,
    db: Session = Depends(get_db)
):
    expense = get_expense_by_id(db, expense_id)

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    return expense


@router.put("/{expense_id}", response_model=ExpenseResponse)
def edit_expense(
    expense_id: int,
    update_data: ExpenseUpdate,
    db: Session = Depends(get_db)
):
    expense = get_expense_by_id(db, expense_id)

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    return update_expense(db, expense, update_data)


@router.delete("/{expense_id}")
def remove_expense(
    expense_id: int,
    db: Session = Depends(get_db)
):
    expense = get_expense_by_id(db, expense_id)

    if not expense:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    delete_expense(db, expense)

    return {"message": "Expense deleted successfully"}


@router.get("/summary/monthly")
def monthly_summary(
    db: Session = Depends(get_db)
):
    expenses = get_expenses(db)

    return build_monthly_summary(expenses)
