import { useState } from 'react'
import './App.css'
import ExpenseForm from './components/expenseForm';
import ExpenseCard from './components/ExpenseCard';

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (userInputText, userInputSum, userInputCat) => {
    if(userInputText && userInputSum){
      const newExpense = {
        id: Date.now(),
        text: userInputText,
        sum: +userInputSum,
        category: userInputCat
      }
      setExpenses([...expenses, newExpense]);
    }
  };

  console.log(expenses);

  return (
    <>
      <h1>👋 Hi! I'm your financial helper</h1>
      <ExpenseForm addExpense={addExpense}/>
      {expenses.map((expense)=>(
        <ExpenseCard 
          key = {expense.id}
          expense = {expense}
        />
      ))}
    </>
    
  )
}

export default App
