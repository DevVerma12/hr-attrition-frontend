import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BrainCircuit } from 'lucide-react';

const AttritionAnalysis = () => {
  const [factors, setFactors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFactors = async () => {
      try {
        const res = await api.get('/api/analysis/factors');
        const sortedFactors = res.data.map(item => ({
          name: item.feature,
          importance: item.importance
        }));
        setFactors(sortedFactors);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFactors();
  }, []);

  if (loading) return <div className="flex h-full items-center justify-center">Loading ML factors...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Attrition Factors</h2>
        <p className="text-muted-foreground">What drives your employees to leave? Insights powered by Random Forest ML.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {factors.slice(0, 3).map((factor, i) => (
          <motion.div
            key={factor.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full border-t-4 border-t-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">#{i + 1} Risk Factor</CardTitle>
                <CardDescription className="text-2xl font-bold text-foreground mt-2">
                  {factor.name.replace(/_/g, ' ')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mt-2">
                  <BrainCircuit className="h-4 w-4 text-primary" />
                  <span className="font-medium text-primary">{factor.importance.toFixed(1)}% Importance</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Feature Importance Ranking</CardTitle>
          <CardDescription>
            The relative influence of each attribute in predicting employee attrition.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={factors}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" tickFormatter={(value) => `${value}%`} />
                <YAxis dataKey="name" type="category" width={150} tickFormatter={(value) => value.replace(/_/g, ' ')} />
                <Tooltip 
                  formatter={(value) => [`${value.toFixed(2)}%`, 'Importance']}
                  labelFormatter={(label) => label.replace(/_/g, ' ')}
                />
                <Bar dataKey="importance" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AttritionAnalysis;
