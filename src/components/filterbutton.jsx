// src/components/FilterButton.jsx
// A reusable toggle button that switches between "Show All" and "Show Non-Spicy Only".
// Props:
//   showNonSpicy  — current filter state (boolean) from App
//   onToggle      — the setter function passed down from App

const FilterButton = ({ showNonSpicy, onToggle }) => {
  return (
    <div className="filter-bar">
      <p className="filter-label">Filter menu:</p>

      {/* Ternary: button label & style changes based on current filter state */}
      <button
        className={`filter-btn ${showNonSpicy ? "active-filter" : ""}`}
        onClick={onToggle}
      >
        {showNonSpicy ? "✅ Showing Non-Spicy Only" : "🌿 Show Non-Spicy Only"}
      </button>

      {showNonSpicy && (
        <button className="reset-btn" onClick={onToggle}>
          ❌ Reset — Show All
        </button>
      )}
    </div>
  );
};

export default FilterButton;