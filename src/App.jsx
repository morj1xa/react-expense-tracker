import { useState } from 'react'
import './App.css'
import ExpenseForm from './components/expenseForm';

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (userInputText, userInputSum, userInputCat) => {
    if(userInput){
      const newExpense = {
        id: Date.now(),
        text: userInputText,
        sum: userInputSum,
        category: userInputCat
      }
      setExpenses([...expenses, newExpense]);
    }
  };

  return (
    <>
      <h1>👋 Hi! I'm your financial helper</h1>
      <ExpenseForm />
    </>
    
  )
}

export default App
