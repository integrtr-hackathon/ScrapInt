import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '../../api';

const COLORS = ['#000000', '#333333', '#666666', '#999999'];

export default function EmployeeProfile({ userId }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      setError(null);
      const { data } = await api.get(`/users/${userId}`);
      setProfile(data);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      setError('User not found. Please enter a valid User ID.');
      setProfile(null);
    }
  };

  if (error) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <h2 style={{ color: '#000000' }}>⚠ {error}</h2>
          <p style={{ marginTop: '10px', color: '#666666' }}>Try User IDs: 1, 2, 3, 4, or 5</p>
        </div>
      </div>
    );
  }

  if (!profile) return <div className="container">Loading...</div>;

  const groupTypeData = profile.groupIds?.reduce((acc, group) => {
    const existing = acc.find(item => item.name === group.type);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: group.type, value: 1 });
    }
    return acc;
  }, []) || [];

  return (
    <div className="container">
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '80px', height: '80px', border: '3px solid #000000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000000', fontSize: '32px', fontWeight: 'bold', background: '#ffffff' }}>
            {profile.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ margin: '0 0 5px 0' }}>{profile.name}</h1>
            <p style={{ color: '#666666', margin: 0 }}>{profile.jobTitle} • {profile.department}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Personal Information</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>EMAIL</div>
              <div style={{ fontWeight: '500' }}>{profile.email}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>DEPARTMENT</div>
              <div style={{ fontWeight: '500' }}>{profile.department || 'N/A'}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>JOB TITLE</div>
              <div style={{ fontWeight: '500' }}>{profile.jobTitle || 'N/A'}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>LOCATION</div>
              <div style={{ fontWeight: '500' }}>{profile.location || 'N/A'}</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>COUNTRY</div>
              <div style={{ fontWeight: '500' }}>{profile.country || 'N/A'}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Group Distribution</h3>
          {groupTypeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={groupTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#000000"
                  dataKey="value"
                  stroke="#000000"
                  strokeWidth={2}
                >
                  {groupTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="#000000" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#ffffff', border: '2px solid #000000' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ textAlign: 'center', color: '#666666' }}>No group data available</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>
          My Permission Groups ({profile.groupIds?.length || 0})
        </h3>
        {profile.groupIds && profile.groupIds.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Group Name</th>
                <th>Type</th>
                <th>User Type</th>
                <th>Members</th>
              </tr>
            </thead>
            <tbody>
              {profile.groupIds.map(group => (
                <tr key={group._id}>
                  <td style={{ fontWeight: '500' }}>{group.groupName}</td>
                  <td>
                    <span className="badge">
                      {group.type}
                    </span>
                  </td>
                  <td>{group.userType}</td>
                  <td>{group.activeMembershipCount || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666666' }}>
            <p>No permission groups assigned</p>
          </div>
        )}
      </div>
    </div>
  );
}
