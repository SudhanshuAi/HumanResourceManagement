import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Clock } from 'lucide-react';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import AttendanceManager from './components/AttendanceManager';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <nav className="nav">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.25rem' }}>
                    <div style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem', borderRadius: '8px' }}>
                        HR
                    </div>
                    <span>HRMS Lite</span>
                </div>
                <div className="nav-links">
                    <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <LayoutDashboard size={18} />
                        Dashboard
                    </NavLink>
                    <NavLink to="/employees" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={18} />
                        Employees
                    </NavLink>
                    <NavLink to="/attendance" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={18} />
                        Attendance
                    </NavLink>
                </div>
            </nav>

            <main style={{ minHeight: 'calc(100vh - 73px)' }}>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/employees" element={<EmployeeList />} />
                    <Route path="/attendance" element={<AttendanceManager />} />
                </Routes>
            </main>

            <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.875rem', borderTop: '1px solid var(--border)', background: 'white' }}>
                HRMS Lite &copy; {new Date().getFullYear()} - Professional HR Management Solution
            </footer>
        </BrowserRouter>
    );
};

export default App;
