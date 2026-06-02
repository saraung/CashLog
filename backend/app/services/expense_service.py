
from sqlalchemy.orm import Session

from app.models.expense import Expense


def create_expense(db: Session, expense_data):
    expense = Expense(**expense_data.dict())

    db.add(expense)
    db.commit()
    db.refresh(expense)

    return expense


def get_expenses(
    db: Session,
    category=None,
    title=None,
    from_date=None,
    to_date=None
):
    query = db.query(Expense)

    if category:
        query = query.filter(Expense.category == category)

    if title:
        query = query.filter(Expense.title.ilike(f"%{title}%"))

    if from_date:
        query = query.filter(Expense.date >= from_date)

    if to_date:
        query = query.filter(Expense.date <= to_date)

    return query.order_by(Expense.date.desc()).all()


def get_expense_by_id(db: Session, expense_id: int):
    return db.query(Expense).filter(Expense.id == expense_id).first()


def update_expense(db: Session, expense, update_data):
    for key, value in update_data.dict(exclude_unset=True).items():
        setattr(expense, key, value)

    db.commit()
    db.refresh(expense)

    return expense


def delete_expense(db: Session, expense):
    db.delete(expense)
    db.commit()
