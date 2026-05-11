import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Search } from 'lucide-react';

const EmployeeExplorer = () => {
  const [employees, setEmployees] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');

  useEffect(() => {
    const fetchEmps = async () => {
      try {
        const res = await api.get('/api/analysis/employees');
        setEmployees(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEmps();
  }, []);

  useEffect(() => {
    let result = employees;
    if (deptFilter !== 'All') {
      result = result.filter(e => e.department === deptFilter);
    }
    if (riskFilter !== 'All') {
      result = result.filter(e => e.risk_level === riskFilter);
    }
    if (searchTerm) {
      result = result.filter(e => 
        e.employee_number.toString().includes(searchTerm) || 
        e.job_role.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFiltered(result);
  }, [searchTerm, deptFilter, riskFilter, employees]);

  if (loading) return <div className="flex h-full items-center justify-center">Loading employee data...</div>;

  const departments = ['All', ...new Set(employees.map(e => e.department))];
  const riskLevels = ['All', 'High', 'Medium', 'Low'];

  const getRiskBadge = (level) => {
    switch (level) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Medium': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Employee Explorer</h2>
        <p className="text-muted-foreground">Search and filter individual employee risk profiles.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search ID or Role..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select
              className="flex h-9 w-[150px] items-center justify-between rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              className="flex h-9 w-[150px] items-center justify-between rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
            >
              {riskLevels.map(r => <option key={r} value={r}>{r} Risk</option>)}
            </select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                <tr>
                  <th className="px-6 py-3 font-medium">Emp ID</th>
                  <th className="px-6 py-3 font-medium">Department</th>
                  <th className="px-6 py-3 font-medium">Job Role</th>
                  <th className="px-6 py-3 font-medium">Monthly Income</th>
                  <th className="px-6 py-3 font-medium">Risk Score</th>
                  <th className="px-6 py-3 font-medium text-center">Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((emp) => (
                  <tr key={emp.employee_number} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-medium">#{emp.employee_number}</td>
                    <td className="px-6 py-4">{emp.department}</td>
                    <td className="px-6 py-4">{emp.job_role}</td>
                    <td className="px-6 py-4">₹{emp.monthly_income}</td>
                    <td className="px-6 py-4">{emp.risk_score.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getRiskBadge(emp.risk_level)}`}>
                        {emp.risk_level}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">No employees found matching the filters.</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmployeeExplorer;
