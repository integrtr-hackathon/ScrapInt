import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Dashboard from './components/admin/Dashboard';
import GroupList from './components/admin/GroupList';
import GroupDetails from './components/admin/GroupDetails';
import RoleManagement from './components/admin/RoleManagement';
import EmployeeProfile from './components/employee/EmployeeProfile';
import Navigation from './components/Navigation';

function App() {
  const [userType, setUserType] = useState('Admin');
  const [selectedUserId, setSelectedUserId] = useState(1);

  useEffect(() => {
    const savedUserType = localStorage.getItem('userType');
    const savedUserId = localStorage.getItem('selectedUserId');
    if (savedUserType) setUserType(savedUserType);
    if (savedUserId) setSelectedUserId(Number(savedUserId));
  }, []);

  const handleUserTypeChange = (type) => {
    setUserType(type);
    localStorage.setItem('userType', type);
  };

  const handleUserIdChange = (id) => {
    setSelectedUserId(id);
    localStorage.setItem('selectedUserId', id);
  };

  return (
    <BrowserRouter>
      <Navigation 
        userType={userType} 
        onUserTypeChange={handleUserTypeChange}
        selectedUserId={selectedUserId}
        onUserIdChange={handleUserIdChange}
      />
      <Routes>
        {userType === 'Admin' ? (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/groups" element={<GroupList />} />
            <Route path="/groups/:id" element={<GroupDetails />} />
            <Route path="/roles" element={<RoleManagement />} />
          </>
        ) : (
          <Route path="*" element={<EmployeeProfile userId={selectedUserId} />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
