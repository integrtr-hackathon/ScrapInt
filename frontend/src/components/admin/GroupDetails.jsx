import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api';

export default function GroupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [editing, setEditing] = useState(id === 'new');

  useEffect(() => {
    if (id !== 'new') {
      fetchGroup();
    } else {
      setGroup({
        groupName: '',
        userType: 'Employee',
        type: 'Static',
        isRbpOnly: false,
        includeCriteria: [],
        excludeCriteria: [],
        members: []
      });
    }
  }, [id]);

  const fetchGroup = async () => {
    try {
      const { data } = await api.get(`/groups/${id}`);
      setGroup(data);
    } catch (error) {
      console.error('Failed to fetch group:', error);
    }
  };

  const handleSave = async () => {
    try {
      if (id === 'new') {
        await api.post('/groups', group);
      } else {
        await api.put(`/groups/${id}`, group);
      }
      navigate('/groups');
    } catch (error) {
      alert('Failed to save group');
    }
  };

  if (!group) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>{id === 'new' ? 'Create New Group' : 'Group Details'}</h1>
      
      <div className="card">
        <div style={{ marginBottom: '15px' }}>
          <label>Group Name</label>
          <input
            type="text"
            value={group.groupName}
            onChange={(e) => setGroup({ ...group, groupName: e.target.value })}
            disabled={!editing}
            style={{ width: '100%', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>User Type</label>
          <select
            value={group.userType}
            onChange={(e) => setGroup({ ...group, userType: e.target.value })}
            disabled={!editing}
            style={{ width: '100%', marginTop: '5px' }}
          >
            <option>Employee</option>
            <option>Contractor</option>
            <option>Admin</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Type</label>
          <select
            value={group.type}
            onChange={(e) => setGroup({ ...group, type: e.target.value })}
            disabled={!editing}
            style={{ width: '100%', marginTop: '5px' }}
          >
            <option>Static</option>
            <option>Dynamic</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>
            <input
              type="checkbox"
              checked={group.isRbpOnly}
              onChange={(e) => setGroup({ ...group, isRbpOnly: e.target.checked })}
              disabled={!editing}
            />
            {' '}RBP Only
          </label>
        </div>

        <div style={{ marginTop: '20px' }}>
          {editing ? (
            <>
              <button onClick={handleSave} className="primary">Save</button>
              <button onClick={() => navigate('/groups')} className="secondary" style={{ marginLeft: '10px' }}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="primary">Edit</button>
          )}
        </div>
      </div>

      {id !== 'new' && (
        <div className="card">
          <h3>Members ({group.members.length})</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Job Title</th>
              </tr>
            </thead>
            <tbody>
              {group.members.map(member => (
                <tr key={member._id}>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.department}</td>
                  <td>{member.jobTitle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
