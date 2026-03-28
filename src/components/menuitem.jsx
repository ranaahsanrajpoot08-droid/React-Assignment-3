// src/components/MenuItem.jsx
// Renders a single menu item card.
// Uses a ternary operator (? :) for conditional styling based on isSpicy.

const MenuItem = ({ name, price, isSpicy }) => {
  return (
    <div
      className={`menu-card ${isSpicy ? "spicy-card" : "mild-card"}`}
    >
      {/* Spicy badge — conditionally rendered with a ternary */}
      {isSpicy ? (
        <span className="spicy-badge">🔥 Spicy</span>
      ) : (
        <span className="mild-badge">🌿 Mild</span>
      )}

      <h3 className="item-name">
        {name}
        {/* Inline emoji next to name if spicy — ternary operator */}
        {isSpicy ? " 🔥" : ""}
      </h3>

      <div className="item-footer">
        <span className="item-price">Rs. {price}</span>
        <button className="add-btn">Add to Cart +</button>
      </div>
    </div>
  );
};

export default MenuItem;