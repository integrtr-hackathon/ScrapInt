import { Link } from 'react-router-dom';

export default function AdminHome() {
  return (
    <div style={{ padding: '30px', background: '#fff', minHeight: 'calc(100vh - 70px)' }}>
      <h2 style={{ marginBottom: '30px' }}>Admin Centre</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        {/* Chart 1 */}
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', height: '200px' }}>
          <div style={{ display: 'flex', height: '100%', alignItems: 'flex-end', gap: '10px', justifyContent: 'center' }}>
            <div style={{ width: '40px', height: '60%', background: '#ccc' }}></div>
            <div style={{ width: '40px', height: '80%', background: '#999' }}></div>
            <div style={{ width: '40px', height: '50%', background: '#ccc' }}></div>
          </div>
        </div>

        {/* List Card */}
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', height: '200px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ height: '8px', background: '#ccc', borderRadius: '4px' }}></div>
            ))}
          </div>
        </div>

        {/* Chart 2 */}
        <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', height: '200px' }}>
          <div style={{ display: 'flex', height: '100%', alignItems: 'flex-end', gap: '10px', justifyContent: 'center' }}>
            <div style={{ width: '40px', height: '90%', background: '#ccc' }}></div>
            <div style={{ width: '40px', height: '50%', background: '#999' }}></div>
            <div style={{ width: '40px', height: '70%', background: '#ccc' }}></div>
          </div>
        </div>

        {/* Empty Cards */}
        {[1,2,3].map(i => (
          <div key={i} style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', height: '150px' }}></div>
        ))}
      </div>

      <Link to="/admin/roles">
        <button style={{
          padding: '12px 24px',
          background: '#000',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px'
        }}>
          Manage Permission Roles
        </button>
      </Link>
    </div>
  );
}
