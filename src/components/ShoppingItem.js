// components/ShoppingItem.js
import React from "react";

function ShoppingItem({ name, onRemove }) {
  return (
    <div className="shopping-item">
      <span>{name}</span>
      <button onClick={onRemove} className="delete-btn">
        ❌
      </button>
    </div>
  );
}

export default ShoppingItem;
