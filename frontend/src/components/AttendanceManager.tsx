import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';
import { employeeService, attendanceService, Employee, Attendance } from '../services/api';

const AttendanceManager: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [selectedEmployee, setSelectedEmployee] = useState<string>('');
    const [markDate, setMarkDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [records, setRecords] = useState<Attendance[]>([]);
    const [loading, setLoading] = useState(true);
    const [marking, setMarking] = useState(false);

    const [filterDate, setFilterDate] = useState<string>('');

    useEffect(() => {
        employeeService.getAll()
            .then(res => {
                setEmployees(res.data);
                if (res.data.length > 0) setSelectedEmployee(res.data[0].id);
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (selectedEmployee) {
            loadAttendance(selectedEmployee);
        }
    }, [selectedEmployee]);

    const loadAttendance = async (id: string) => {
        try {
            const res = await attendanceService.getByEmployee(id);
            setRecords(res.data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        } catch (err) {
            console.error(err);
        }
    };

    const handleMark = async (status: 'Present' | 'Absent') => {
        if (!selectedEmployee) return;
        setMarking(true);
        try {
            await attendanceService.mark({
                date: markDate,
                status,
                employee_id: selectedEmployee
            });
            loadAttendance(selectedEmployee);
        } catch (err) {
            alert('Failed to mark attendance');
        } finally {
            setMarking(false);
        }
    };

    const filteredRecords = filterDate
        ? records.filter(r => r.date === filterDate)
        : records;

    if (loading) return <div className="container">Loading employees...</div>;

    return (
        <div className="container">
            <h1 style={{ marginBottom: '2rem' }}>Attendance Management</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Mark Attendance</h3>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Select Employee</label>
                        <select
                            className="input"
                            value={selectedEmployee}
                            onChange={e => setSelectedEmployee(e.target.value)}
                        >
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.full_name} ({emp.id})</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Select Date</label>
                        <input
                            type="date"
                            className="input"
                            value={markDate}
                            onChange={e => setMarkDate(e.target.value)}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                        <button
                            className="btn btn-primary"
                            style={{ background: 'var(--success)', justifyContent: 'center' }}
                            disabled={marking || !selectedEmployee}
                            onClick={() => handleMark('Present')}
                        >
                            <CheckCircle size={20} />
                            Mark Present
                        </button>
                        <button
                            className="btn btn-danger"
                            style={{ justifyContent: 'center' }}
                            disabled={marking || !selectedEmployee}
                            onClick={() => handleMark('Absent')}
                        >
                            <XCircle size={20} />
                            Mark Absent
                        </button>
                    </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3>Recent Records</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Filter:</span>
                            <input
                                type="date"
                                className="input"
                                style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
                                value={filterDate}
                                onChange={e => setFilterDate(e.target.value)}
                            />
                            {filterDate && (
                                <button
                                    className="btn btn-outline"
                                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                                    onClick={() => setFilterDate('')}
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRecords.map(record => (
                                <tr key={record.id}>
                                    <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Calendar size={16} color="var(--text-muted)" />
                                        {record.date}
                                    </td>
                                    <td>
                                        <span className={`badge badge-${record.status.toLowerCase()}`}>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {records.length === 0 && (
                                <tr>
                                    <td colSpan={2} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                        No attendance records found for this employee.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AttendanceManager;
