// components/ShoppingList.js
import React from "react";
import ShoppingItem from "./ShoppingItem";

function ShoppingList({ items, onRemoveItem }) {
  return (
    <div className="shopping-list">
      {items.length === 0 ? (
        <p className="empty-text">Your shopping list is empty 🛍️</p>
      ) : (
        items.map((item) => (
          <ShoppingItem
            key={item.id}
            name={item.name}
            onRemove={() => onRemoveItem(item.id)}
          />
        ))
      )}
    </div>
  );
}

export default ShoppingList;
