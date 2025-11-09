import React, { useState } from "react";

export default function ExpenseForm({addExpense}) {
    const [userInputText, setUserInputText] = useState("");
    const [userInputSum, setUserInputSum] = useState("");
    const [userInputCat, setUserInputCat] = useState("food");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!userInputText || !userInputSum) return;
        addExpense(userInputText,userInputSum,userInputCat);
        setUserInputText('');
        setUserInputSum("");
        setUserInputCat("food")
    }

    return (
        <form className="expense-form" onSubmit={handleSubmit}>
            <div className="expense-container">
                <input 
                    className="expense-input" 
                    type="text" 
                    placeholder="Enter text..."
                    value={userInputText}  
                    onChange={(e)=>setUserInputText(e.target.value)}
                />
                <input 
                    className="expense-input" 
                    type="number" 
                    placeholder="Enter sum..."
                    value={userInputSum}
                    onChange={(e)=>setUserInputSum(e.target.value)}
                />
                <select
                    className="expense-input"
                    value={userInputCat}
                    onChange={(e)=>setUserInputCat(e.target.value)}
                    >
                    <option value="food">🌮 Food</option>
                    <option value="vehicle">🚗 Vehicle</option>
                    <option value="entertainment">🥳 Entertainment</option>
                    <option value="other">🌎 Other</option>
                </select>
            </div>
            <button className="add-button">Add</button>
        </form>
    )
}