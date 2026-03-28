// src/components/MenuList.jsx
// Receives the (already filtered or full) items array from App.
// Uses .map() to render a <MenuItem /> for each item.
// IMPORTANT: Every mapped element gets a unique key={item.id} — required by React.

import MenuItem from "./MenuItem";

const MenuList = ({ items }) => {
  // If no items match the filter, show a friendly message
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>😔 No items match your filter right now.</p>
      </div>
    );
  }

  return (
    <div className="menu-grid">
      {/*
        .map() loops over the items array.
        key={item.id} → unique key prop (prevents React console error).
        All item data is spread to MenuItem as props.
      */}
      {items.map((item) => (
        <MenuItem
          key={item.id}      // ← unique key prop — REQUIRED
          name={item.name}
          price={item.price}
          isSpicy={item.isSpicy}
        />
      ))}
    </div>
  );
};

export default MenuList;