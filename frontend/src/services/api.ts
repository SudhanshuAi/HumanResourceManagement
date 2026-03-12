import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
});

export interface Employee {
  id: string;
  full_name: string;
  email: string;
  department: string;
  present_count?: number;
}

export interface Attendance {
  id: number;
  date: string;
  status: 'Present' | 'Absent';
  employee_id: string;
}

export interface DashboardSummary {
  total_employees: number;
  total_present_today: number;
  total_absent_today: number;
}

export const employeeService = {
  getAll: () => api.get<Employee[]>('/employees/'),
  getById: (id: string) => api.get<Employee>(`/employees/${id}`),
  create: (data: Omit<Employee, 'attendance_records'>) => api.post<Employee>('/employees/', data),
  delete: (id: string) => api.delete(`/employees/${id}`),
};

export const attendanceService = {
  mark: (data: { date: string; status: string; employee_id: string }) => api.post<Attendance>('/attendance/', data),
  getByEmployee: (id: string) => api.get<Attendance[]>(`/attendance/${id}`),
};

export const dashboardService = {
  getSummary: () => api.get<DashboardSummary>('/dashboard/summary'),
}

export default api;
