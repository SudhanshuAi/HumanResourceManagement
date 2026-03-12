import React, { useEffect, useState } from 'react';
import { Users, UserCheck, UserX } from 'lucide-react';
import { dashboardService, DashboardSummary } from '../services/api';

const Dashboard: React.FC = () => {
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dashboardService.getSummary()
            .then(res => setSummary(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="container">Loading dashboard...</div>;

    return (
        <div className="container">
            <h1 style={{ marginBottom: '2rem' }}>HR Dashboard</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#dbeafe', padding: '1rem', borderRadius: '12px', color: '#1e40af' }}>
                        <Users size={32} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Employees</p>
                        <h2 style={{ fontSize: '2rem' }}>{summary?.total_employees || 0}</h2>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#dcfce7', padding: '1rem', borderRadius: '12px', color: '#166534' }}>
                        <UserCheck size={32} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Present Today</p>
                        <h2 style={{ fontSize: '2rem' }}>{summary?.total_present_today || 0}</h2>
                    </div>
                </div>

                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: '#fee2e2', padding: '1rem', borderRadius: '12px', color: '#991b1b' }}>
                        <UserX size={32} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Absent Today</p>
                        <h2 style={{ fontSize: '2rem' }}>{summary?.total_absent_today || 0}</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
