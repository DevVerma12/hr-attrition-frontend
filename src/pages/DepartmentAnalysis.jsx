import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DepartmentAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDept = async () => {
      try {
        const res = await api.get('/api/analysis/department');
        setData(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDept();
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center">Loading department data...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Department Analysis</h2>
        <p className="text-muted-foreground">Breakdown of attrition rates and risk factors across departments.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((dept, i) => (
          <motion.div
            key={dept.department}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full border-t-4" style={{ borderTopColor: i % 2 === 0 ? '#3b82f6' : '#8b5cf6' }}>
              <CardHeader>
                <CardTitle>{dept.department}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Attrition Rate</span>
                  <span className="text-2xl font-bold">{dept.attrition_rate.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Employees</span>
                  <span className="font-medium">{dept.total_employees}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Departed</span>
                  <span className="font-medium text-destructive">{dept.attrition_count}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Avg Risk Score</span>
                  <span className="font-medium">{dept.avg_risk_score.toFixed(1)}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Average Risk Score by Department</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" />
                <YAxis tickFormatter={(value) => `${value.toFixed(0)}%`} />
                <Tooltip formatter={(value) => [`${value.toFixed(1)}%`, 'Avg Risk Score']} />
                <Bar dataKey="avg_risk_score" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DepartmentAnalysis;
