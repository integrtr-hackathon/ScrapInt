import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../../api';

const COLORS = ['#000000', '#333333', '#666666', '#999999', '#cccccc'];

export default function Dashboard() {
  const [stats, setStats] = useState({ groups: 0, users: 0, roles: 0 });
  const [departmentData, setDepartmentData] = useState([]);
  const [groupTypeData, setGroupTypeData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [groups, users, roles] = await Promise.all([
        api.get('/groups'),
        api.get('/users'),
        api.get('/roles')
      ]);

      setStats({
        groups: groups.data.length,
        users: users.data.length,
        roles: roles.data.length
      });

      // Department distribution
      const deptCount = {};
      users.data.forEach(user => {
        const dept = user.department || 'Unassigned';
        deptCount[dept] = (deptCount[dept] || 0) + 1;
      });
      setDepartmentData(
        Object.entries(deptCount).map(([name, value]) => ({ name, value }))
      );

      // Group type distribution
      const typeCount = { Static: 0, Dynamic: 0 };
      groups.data.forEach(group => {
        typeCount[group.type] = (typeCount[group.type] || 0) + 1;
      });
      setGroupTypeData([
        { name: 'Static Groups', value: typeCount.Static },
        { name: 'Dynamic Groups', value: typeCount.Dynamic }
      ]);

      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px' }}>Admin Dashboard</h1>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <Link to="/groups" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', background: '#000000', color: '#ffffff', cursor: 'pointer' }}>
            <h2 style={{ fontSize: '48px', margin: '10px 0', color: '#ffffff' }}>{stats.groups}</h2>
            <p style={{ fontSize: '18px', margin: '10px 0' }}>Permission Groups</p>
          </div>
        </Link>
        <div className="card" style={{ textAlign: 'center', background: '#ffffff', color: '#000000' }}>
          <h2 style={{ fontSize: '48px', margin: '10px 0' }}>{stats.users}</h2>
          <p style={{ fontSize: '18px', margin: '10px 0' }}>Total Users</p>
        </div>
        <Link to="/roles" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', background: '#000000', color: '#ffffff', cursor: 'pointer' }}>
            <h2 style={{ fontSize: '48px', margin: '10px 0', color: '#ffffff' }}>{stats.roles}</h2>
            <p style={{ fontSize: '18px', margin: '10px 0' }}>Permission Roles</p>
          </div>
        </Link>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
        {/* Department Distribution */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Users by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#000000" />
              <XAxis dataKey="name" stroke="#000000" />
              <YAxis stroke="#000000" />
              <Tooltip contentStyle={{ background: '#ffffff', border: '2px solid #000000' }} />
              <Bar dataKey="value" fill="#000000" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Group Type Distribution */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Group Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={groupTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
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
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ marginTop: '20px' }}>
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
          <Link to="/groups/new">
            <button className="primary">Create New Group</button>
          </Link>
          <Link to="/roles">
            <button className="primary">Manage Roles</button>
          </Link>
          <Link to="/groups">
            <button className="secondary">View All Groups</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
