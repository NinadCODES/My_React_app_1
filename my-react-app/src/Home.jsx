export default function Home({ user, onOpenLogin, onLogout }) {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #f59e0b', paddingBottom: '12px' }}>
        <h1 style={{ color: '#d97706', margin: 0 }}>SunPeak Solar</h1>
        <div>
          {user ? (
            <>
              <span style={{ marginRight: '12px' }}>Hi, {user}</span>
              <button onClick={onLogout} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={onOpenLogin}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f59e0b',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      <main style={{ marginTop: '30px' }}>
        <h2>Clean Solar Energy for Homes & Businesses</h2>
        <p>
          SunPeak Solar provides affordable rooftop solar panels, battery storage,
          and complete installation services to help you cut electricity bills.
        </p>
        <ul>
          <li>Rooftop Solar Panel Installation</li>
          <li>Solar Battery Backup Systems</li>
          <li>24/7 Maintenance & Support</li>
        </ul>
      </main>
    </div>
  );
}
