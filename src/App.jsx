import { useEffect, useState } from "react";
import "./App.css";
import ExpenseForm from "./components/expenseForm";
import ExpenseCard from "./components/ExpenseCard";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [totalSum, setTotalSum] = useState(0);

  useEffect(() => {
    calculateTotal();
  }, [expenses]);

  const addExpense = (userInputText, userInputSum, userInputCat) => {
    if (userInputText && userInputSum) {
      const newExpense = {
        id: Date.now(),
        text: userInputText,
        sum: +userInputSum,
        category: userInputCat,
      };
      setExpenses([...expenses, newExpense]);
    }
  };

  const calculateTotal = () => {
    let total = 0;
    if (expenses) {
      expenses.map((ex) => {
        total += ex.sum;
      });
    }
    setTotalSum(total);
  };

  console.log(totalSum);

  return (
    <>
      <h1>👋 Hi! I'm your financial helper</h1>
      <ExpenseForm addExpense={addExpense} />
      <div className="expense-list">
        {expenses.map((expense) => (
          <ExpenseCard key={expense.id} expense={expense} />
        ))}
      </div>
      <p>Total: {totalSum.toFixed(2)}$</p>
    </>
  );
}

export default App;
