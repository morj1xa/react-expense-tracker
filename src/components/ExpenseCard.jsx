import React from "react";

export default function ExpenseCard({ expense }) {
  return (
    <div className="expense-card">
      <h1>
        {expense.text.length > 10
          ? expense.text.slice(0, 10) + "..."
          : expense.text}
      </h1>
      <h2>Sum: {expense.sum.toFixed(2)}$</h2>
      <h3>{expense.category}</h3>
    </div>
  );
}
