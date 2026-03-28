// src/App.jsx
// Root component.
// STATE:   showNonSpicy — boolean, toggled by the FilterButton.
// FILTER:  .filter() on menuItems array based on state.
// RENDER:  passes filtered list down to MenuList via props.

import { useState }   from "react";
import menuItems      from "./data/menuItems.js";      // ← .js  (data file)
import Header         from "./components/Header.jsx";  // ← .jsx (component)
import FilterButton   from "./components/FilterButton.jsx"; // ← .jsx
import MenuList       from "./components/MenuList.jsx";     // ← .jsx
import "./App.css";

function App() {
  // React State — controls whether we show all items or non-spicy only
  const [showNonSpicy, setShowNonSpicy] = useState(false);

  // Toggle handler passed to FilterButton
  const handleToggle = () => {
    setShowNonSpicy((prev) => !prev);
  };

  // ES6 Array.filter() — only runs when showNonSpicy is true
  // When false, we keep the full original array unchanged
  const displayedItems = showNonSpicy
    ? menuItems.filter((item) => item.isSpicy === false)
    : menuItems;

  return (
    <div className="app-wrapper">
      <Header />

      <main className="main-content">
        {/* Section title + item count */}
        <div className="section-header">
          <h2 className="section-title">Our Menu</h2>
          <span className="item-count">{displayedItems.length} items</span>
        </div>

        {/* Filter button — receives state & toggle handler */}
        <FilterButton showNonSpicy={showNonSpicy} onToggle={handleToggle} />

        {/* Menu grid — receives the already-filtered array */}
        <MenuList items={displayedItems} />
      </main>

      <footer className="site-footer">
        <p>© 2025 Biryani House · Powered by Foodpanda 🐼</p>
      </footer>
    </div>
  );
}

export default App;