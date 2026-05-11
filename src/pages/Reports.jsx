import React from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Download, FileText } from 'lucide-react';

const Reports = () => {
  const handleExport = async () => {
    try {
      const res = await api.get('/api/reports/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'attrition_report.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      console.error('Failed to export report', err);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Export Reports</h2>
        <p className="text-muted-foreground">Download comprehensive risk analysis reports for your organization.</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle>Full Employee Risk Report</CardTitle>
                <CardDescription>
                  CSV export containing all employees with their calculated risk scores and predicted risk levels.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-muted/50 p-6 rounded-lg border border-border">
              <div className="text-sm text-muted-foreground">
                <p>Includes:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Employee Demographics</li>
                  <li>Job Role & Department</li>
                  <li>ML Risk Score (0-100%)</li>
                  <li>Risk Level Category</li>
                </ul>
              </div>
              <Button onClick={handleExport} className="w-full sm:w-auto" size="lg">
                <Download className="mr-2 h-4 w-4" />
                Download CSV
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Reports;
