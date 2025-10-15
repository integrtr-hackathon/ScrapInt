import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

export default function GroupList() {
  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const { data } = await api.get('/groups');
      setGroups(data);
    } catch (error) {
      console.error('Failed to fetch groups:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this group?')) return;
    try {
      await api.delete(`/groups/${id}`);
      fetchGroups();
    } catch (error) {
      alert('Failed to delete group');
    }
  };

  const filtered = groups.filter(g => 
    g.groupName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Permission Groups</h1>
        <Link to="/groups/new">
          <button className="primary">Create New Group</button>
        </Link>
      </div>
      
      <input
        type="text"
        placeholder="Search groups..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', marginBottom: '20px' }}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Group Name</th>
            <th>User Type</th>
            <th>Type</th>
            <th>RBP Only</th>
            <th>Active Members</th>
            <th>Last Modified</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(group => (
            <tr key={group.id}>
              <td>{group.id}</td>
              <td>
                <Link to={`/groups/${group.id}`}>{group.groupName}</Link>
              </td>
              <td>{group.userType}</td>
              <td>{group.type}</td>
              <td>{group.isRbpOnly ? '✓' : ''}</td>
              <td>
                <Link to={`/groups/${group.id}`}>{group.activeMembershipCount}</Link>
              </td>
              <td>{new Date(group.lastModified).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleDelete(group.id)} className="danger" style={{ fontSize: '12px' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
