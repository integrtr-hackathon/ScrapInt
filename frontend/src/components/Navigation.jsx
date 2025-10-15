import { Link, useLocation } from 'react-router-dom';

export default function Navigation({ userType, onUserTypeChange, selectedUserId, onUserIdChange }) {
  const location = useLocation();
  
  return (
    <nav style={{ background: '#f5f5f5', padding: '15px 30px', borderBottom: '1px solid #ddd' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontWeight: 'bold' }}>INTEGRITR</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link 
              to="/" 
              style={{ 
                color: '#000', 
                textDecoration: 'none',
                borderBottom: location.pathname === '/' ? '2px solid #000' : 'none',
                paddingBottom: '5px'
              }}
            >
              Home
            </Link>
            <Link 
              to="/admin" 
              style={{ 
                color: '#000', 
                textDecoration: 'none',
                borderBottom: location.pathname.includes('/admin') ? '2px solid #000' : 'none',
                paddingBottom: '5px'
              }}
            >
              Admin centre
            </Link>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button style={{ background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer' }}>🔍</button>
          <button style={{ background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer' }}>🎤</button>
        </div>
      </div>
    </nav>
  );
}
