// components/ShoppingInput.js
import React, { useState } from "react";

function ShoppingInput({ onAddItem }) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddItem(inputValue);
    setInputValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="shopping-input-form">
      <input
        type="text"
        placeholder="Enter item name..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit">Add Item</button>
    </form>
  );
}

export default ShoppingInput;
