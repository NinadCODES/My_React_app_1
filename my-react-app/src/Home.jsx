import "./Home.css";

export default function Home({ user, onOpenLogin, onLogout }) {
  return (
    <div className="home-container">
      {/* Top Navbar */}
      <header className="navbar">
        <h1 className="brand">☀️ SunPeak Solar</h1>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="user-greeting">Hi, {user}</span>
              <button onClick={onLogout} className="btn-outline">
                Logout
              </button>
            </>
          ) : (
            <button onClick={onOpenLogin} className="btn-primary">
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <span className="hero-badge">Clean • Reliable • Sustainable</span>
        <h2>Power Your Future with Clean Solar Energy</h2>
        <p>
          SunPeak Solar designs and installs high-efficiency rooftop solar
          panels and smart battery systems to slash your monthly electricity
          bills.
        </p>
        {!user && (
          <button onClick={onOpenLogin} className="btn-primary">
            Get Started — Sign In
          </button>
        )}
      </section>

      {/* Quick Company Stats */}
      <section className="stats-bar">
        <div className="stat-item">
          <h3>5,000+</h3>
          <p>Homes Powered</p>
        </div>
        <div className="stat-item">
          <h3>25 Years</h3>
          <p>Panel Warranty</p>
        </div>
        <div className="stat-item">
          <h3>Up to 80%</h3>
          <p>Bill Savings</p>
        </div>
      </section>

      {/* Services Grid */}
      <main className="services-section">
        <h3 className="section-title">Our Solar Solutions</h3>
        <div className="services-grid">
          <div className="service-card">
            <h4>🏠 Rooftop Solar Panels</h4>
            <p>
              Custom-engineered residential solar installations built for
              maximum sunlight capture and long-term durability.
            </p>
          </div>
          <div className="service-card">
            <h4>🔋 Battery Backup Systems</h4>
            <p>
              Store excess daytime solar energy so your home stays powered
              through outages and peak evening hours.
            </p>
          </div>
          <div className="service-card">
            <h4>🛠️ 24/7 Maintenance</h4>
            <p>
              Real-time performance monitoring, panel cleaning, and annual
              health checks from our certified technicians.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        © {new Date().getFullYear()} SunPeak Solar Solutions. All rights
        reserved.
      </footer>
    </div>
  );
}
