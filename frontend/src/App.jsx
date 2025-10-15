import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AdminHome from './components/admin/AdminHome';
import RoleManagement from './components/admin/RoleManagement';
import Navigation from './components/Navigation';

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/roles" element={<RoleManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
