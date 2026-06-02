
def build_monthly_summary(expenses):
    total_spent = 0
    by_category = {}

    for expense in expenses:
        total_spent += expense.amount

        if expense.category not in by_category:
            by_category[expense.category] = 0

        by_category[expense.category] += expense.amount

    return {
        "total_spent": total_spent,
        "by_category": by_category
    }
