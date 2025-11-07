import React from "react";

export default function ExpenseForm() {
    return (
        <form className="expense-form">
            <div className="expense-container">
                <input className="expense-input" type="text" placeholder="Enter text..."/>
                <input className="expense-input" type="number" placeholder="Enter sum..."/>
                <select className="expense-input" name="category" id="category-select">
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