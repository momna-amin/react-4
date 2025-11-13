// App.js
import React, { useState } from "react";
import ShoppingInput from "./components/ShoppingInput";
import ShoppingList from "./components/ShoppingList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);

  // Add new item
  const addItem = (itemName) => {
    if (itemName.trim() === "") return;
    const newItem = { id: Date.now(), name: itemName };
    setItems([...items, newItem]);
  };

  // Delete item
  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="app-container">
      <h1>🛒 Shopping List</h1>
      <ShoppingInput onAddItem={addItem} />
      <ShoppingList items={items} onRemoveItem={removeItem} />
    </div>
  );
}

export default App;
