import { useEffect, useState } from 'react';
import api from '../../api';

export default function RoleManagement() {
  const [roles, setRoles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [newRole, setNewRole] = useState({ roleName: '', description: '' });

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const { data } = await api.get('/roles');
      setRoles(data);
    } catch (error) {
      console.error('Failed to fetch roles:', error);
    }
  };

  const handleCreate = async () => {
    try {
      await api.post('/roles', newRole);
      setNewRole({ roleName: '', description: '' });
      fetchRoles();
    } catch (error) {
      alert('Failed to create role');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this role?')) return;
    try {
      await api.delete(`/roles/${id}`);
      fetchRoles();
    } catch (error) {
      alert('Failed to delete role');
    }
  };

  return (
    <div className="container">
      <h1>Permission Roles</h1>

      <div className="card">
        <h3>Create New Role</h3>
        <div style={{ display: 'grid', gap: '10px', marginTop: '15px' }}>
          <input
            type="text"
            placeholder="Role Name"
            value={newRole.roleName}
            onChange={(e) => setNewRole({ ...newRole, roleName: e.target.value })}
          />
          <textarea
            placeholder="Description"
            value={newRole.description}
            onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
            rows="3"
          />
          <button onClick={handleCreate} className="primary">Create Role</button>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Role Name</th>
            <th>Description</th>
            <th>Assigned Groups</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map(role => (
            <tr key={role.id}>
              <td>{role.id}</td>
              <td>{role.roleName}</td>
              <td>{role.description}</td>
              <td>{role.assignedGroups?.length || 0}</td>
              <td>
                <button onClick={() => handleDelete(role.id)} className="danger" style={{ fontSize: '12px' }}>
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
