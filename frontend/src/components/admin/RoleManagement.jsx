import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

export default function RoleManagement() {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const { data } = await api.get('/groups');
      setGroups(data);
    } catch (error) {
      console.error('Failed to fetch groups:', error);
    }
  };

  return (
    <div style={{ padding: '30px', background: '#fff', minHeight: 'calc(100vh - 70px)' }}>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/admin" style={{ color: '#666', fontSize: '14px' }}>← Back to Admin Centre</Link>
      </div>
      
      <h2 style={{ marginBottom: '30px' }}>Manage permission role</h2>

      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
        <table style={{ width: '100%', background: 'white' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '15px', textAlign: 'left', background: 'transparent' }}>Group Name</th>
              <th style={{ padding: '15px', textAlign: 'left', background: 'transparent' }}>Type</th>
              <th style={{ padding: '15px', textAlign: 'left', background: 'transparent' }}>Members</th>
              <th style={{ padding: '15px', textAlign: 'left', background: 'transparent' }}>Last Modified</th>
            </tr>
          </thead>
          <tbody>
            {groups.map(group => (
              <tr key={group.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}>{group.groupName}</td>
                <td style={{ padding: '15px' }}>{group.type}</td>
                <td style={{ padding: '15px' }}>{group.activeMembershipCount}</td>
                <td style={{ padding: '15px' }}>{new Date(group.lastModified).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
