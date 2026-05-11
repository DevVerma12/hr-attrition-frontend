import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Users, UserMinus, Percent, IndianRupee, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, deptRes] = await Promise.all([
          api.get('/api/analysis/overview'),
          api.get('/api/analysis/department')
        ]);
        setData({
          overview: overviewRes.data,
          departments: deptRes.data
        });
      } catch (err) {
        setError('Failed to load dashboard data. Ensure you have uploaded a dataset.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center">Loading...</div>;
  if (error) return (
    <div className="flex flex-col h-[60vh] items-center justify-center text-center max-w-md mx-auto">
      <AlertCircle className="h-12 w-12 text-destructive mb-4" />
      <h2 className="text-2xl font-bold mb-2">No Data Available</h2>
      <p className="text-muted-foreground mb-4">{error}</p>
      <a href="/upload" className="text-primary hover:underline">Upload Employee Data</a>
    </div>
  );

  const { overview, departments } = data;

  const kpis = [
    { title: 'Total Employees', value: overview.total_employees, icon: Users, color: 'text-blue-500' },
    { title: 'Attrition Count', value: overview.attrition_count, icon: UserMinus, color: 'text-red-500' },
    { title: 'Attrition Rate', value: `${overview.attrition_rate.toFixed(1)}%`, icon: Percent, color: 'text-amber-500' },
    { title: 'Avg Monthly Income', value: `₹${overview.avg_income.toFixed(0)}`, icon: IndianRupee, color: 'text-emerald-500' }
  ];

  const COLORS = ['#ef4444', '#f59e0b', '#22c55e'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Overview of your HR analytics and attrition risk.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Attrition by Department */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Attrition Rate by Department</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departments}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="department" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
                  <RechartsTooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="attrition_rate" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Risk Distribution */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Risk Level Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: 'High', value: overview.risk_distribution.High || 0 },
                      { name: 'Medium', value: overview.risk_distribution.Medium || 0 },
                      { name: 'Low', value: overview.risk_distribution.Low || 0 }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {['High', 'Medium', 'Low'].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2 text-sm">
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500"></span> High</div>
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Medium</div>
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> Low</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
