import React from "react";

export default function ExpenseCard({expense}) {
    return (
        <div className="expense-card">
            <h1>{expense.text}</h1>
        </div>
    )
}