// src/components/Header.jsx
// Static header bar — mimics a Foodpanda-style restaurant header.

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo-area">
          <span className="logo-icon">🍛</span>
          <div>
            <h1 className="restaurant-name">Biryani House</h1>
            <p className="restaurant-tagline">Lahore's Finest Dum Biryani — Order on Foodpanda</p>
          </div>
        </div>
        <div className="header-meta">
          <span className="rating-badge">⭐ 4.8</span>
          <span className="delivery-badge">🛵 30–40 min</span>
        </div>
      </div>
    </header>
  );
};

export default Header;