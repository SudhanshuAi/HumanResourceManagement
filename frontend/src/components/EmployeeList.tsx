import React, { useEffect, useState } from 'react';
import { UserPlus, Trash2, Search } from 'lucide-react';
import { employeeService, Employee } from '../services/api';

const EmployeeList: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ id: '', full_name: '', email: '', department: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const res = await employeeService.getAll();
            setEmployees(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this employee?')) {
            try {
                await employeeService.delete(id);
                loadEmployees();
            } catch (err) {
                alert('Failed to delete employee');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await employeeService.create(formData);
            setFormData({ id: '', full_name: '', email: '', department: '' });
            setShowForm(false);
            loadEmployees();
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Something went wrong');
        }
    };

    if (loading) return <div className="container">Loading employees...</div>;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Employees</h1>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    <UserPlus size={20} />
                    Add Employee
                </button>
            </div>

            {showForm && (
                <div className="card">
                    <h3 style={{ marginBottom: '1rem' }}>New Employee</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Employee ID</label>
                            <input className="input" required value={formData.id} onChange={e => setFormData({ ...formData, id: e.target.value })} placeholder="EMP001" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Full Name</label>
                            <input className="input" required value={formData.full_name} onChange={e => setFormData({ ...formData, full_name: e.target.value })} placeholder="John Doe" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Email</label>
                            <input className="input" type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Department</label>
                            <input className="input" required value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} placeholder="Engineering" />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button className="btn btn-primary" type="submit">Create Employee</button>
                            <button className="btn btn-outline" type="button" onClick={() => setShowForm(false)}>Cancel</button>
                        </div>
                        {error && <p style={{ color: 'var(--danger)', gridColumn: '1 / -1' }}>{error}</p>}
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Attendance</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td style={{ fontWeight: 600 }}>{emp.id}</td>
                                <td>{emp.full_name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <span className="badge badge-present">{emp.present_count || 0} Days</span>
                                </td>
                                <td>
                                    <button className="btn btn-outline" style={{ color: 'var(--danger)', border: 'none' }} onClick={() => handleDelete(emp.id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {employees.length === 0 && (
                            <tr>
                                <td colSpan={5} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No employees found. Add your first employee to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeList;
