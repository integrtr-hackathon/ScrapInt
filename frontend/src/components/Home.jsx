import { Link } from 'react-router-dom';

export default function Home() {
  const quickActions = [
    'Action 1',
    'Action 2', 
    'Action 3',
    'Action 4',
    'Action 5',
    'Action 6',
    'Action 7'
  ];

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 70px)' }}>
      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px', background: '#fff' }}>
        <h3 style={{ marginBottom: '20px' }}>Quick Action</h3>
        <div style={{ 
          display: 'flex', 
          gap: '15px', 
          padding: '20px',
          background: '#666',
          borderRadius: '8px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}>
          {quickActions.map((action, index) => (
            <button
              key={index}
              style={{
                padding: '12px 24px',
                background: '#999',
                border: 'none',
                borderRadius: '20px',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              {action}
            </button>
          ))}
        </div>

        <h3 style={{ marginBottom: '20px' }}>Organizational updates</h3>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ 
            flex: 1,
            background: '#f5f5f5',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ 
              width: '100%',
              height: '150px',
              background: '#999',
              borderRadius: '8px',
              marginBottom: '15px'
            }}></div>
            <p style={{ fontWeight: '500' }}>My Team</p>
          </div>

          <div style={{ 
            flex: 1,
            background: '#f5f5f5',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <div style={{ 
              width: '100%',
              height: '150px',
              background: '#999',
              borderRadius: '8px',
              marginBottom: '15px'
            }}></div>
            <p style={{ fontWeight: '500' }}>Profile</p>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div style={{ 
        width: '300px', 
        background: '#f5f5f5', 
        padding: '30px',
        borderLeft: '1px solid #ddd'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <span style={{ fontSize: '18px' }}>🔍</span>
          <span style={{ fontSize: '18px' }}>🎤</span>
        </div>
        <div style={{ 
          background: '#999',
          height: '400px',
          borderRadius: '8px'
        }}></div>
      </div>
    </div>
  );
}
