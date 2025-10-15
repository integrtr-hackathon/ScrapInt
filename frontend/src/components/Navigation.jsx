import { Link } from 'react-router-dom';

export default function Navigation({ userType, onUserTypeChange, selectedUserId, onUserIdChange }) {
  return (
    <nav style={{ background: '#000000', color: '#ffffff', padding: '15px 20px', marginBottom: '20px', borderBottom: '3px solid #000000' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <h3>SAP Portal</h3>
          {userType === 'Admin' && (
            <>
              <Link to="/" style={{ color: '#ffffff', textDecoration: 'none' }}>Dashboard</Link>
              <Link to="/groups" style={{ color: '#ffffff', textDecoration: 'none' }}>Groups</Link>
              <Link to="/roles" style={{ color: '#ffffff', textDecoration: 'none' }}>Roles</Link>
            </>
          )}
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <select 
            value={userType} 
            onChange={(e) => onUserTypeChange(e.target.value)}
            style={{ padding: '5px 10px', border: '2px solid #ffffff', background: '#000000', color: '#ffffff' }}
          >
            <option value="Admin">Admin View</option>
            <option value="Employee">Employee View</option>
          </select>
          {userType === 'Employee' && (
            <input
              type="number"
              value={selectedUserId}
              onChange={(e) => onUserIdChange(Number(e.target.value))}
              placeholder="User ID"
              style={{ padding: '5px 10px', border: '2px solid #ffffff', background: '#000000', color: '#ffffff', width: '100px' }}
            />
          )}
        </div>
      </div>
    </nav>
  );
}
