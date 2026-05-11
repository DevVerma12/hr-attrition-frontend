import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

const UploadData = () => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await api.post('/api/upload/csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload and process file');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Upload HR Data</h2>
        <p className="text-muted-foreground">Upload your employee dataset in CSV format to generate predictions.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>CSV Upload</CardTitle>
          <CardDescription>
            The file must contain columns such as Age, Department, JobRole, MonthlyIncome, etc.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              isDragging ? 'border-primary bg-primary/5' : 'border-border'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              accept=".csv"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            
            <div className="flex flex-col items-center justify-center space-y-4 cursor-pointer">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                {file ? (
                  <FileSpreadsheet className="h-8 w-8 text-primary" />
                ) : (
                  <Upload className="h-8 w-8 text-primary" />
                )}
              </div>
              <div>
                <p className="text-lg font-medium">
                  {file ? file.name : "Click or drag file to this area to upload"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {file ? `${(file.size / 1024).toFixed(2)} KB` : "Support for a single CSV file."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button 
              onClick={handleUpload} 
              disabled={!file || loading}
              className="w-full sm:w-auto"
            >
              {loading ? 'Processing ML Model...' : 'Upload & Analyze Data'}
            </Button>
          </div>

          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-green-50 text-green-900 dark:bg-green-900/20 dark:text-green-400 rounded-lg flex items-start gap-3 border border-green-200 dark:border-green-800"
            >
              <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium">Success!</h4>
                <p className="text-sm mt-1">{result.message}</p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-red-50 text-red-900 dark:bg-red-900/20 dark:text-red-400 rounded-lg flex items-start gap-3 border border-red-200 dark:border-red-800"
            >
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium">Upload Failed</h4>
                <p className="text-sm mt-1">{error}</p>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UploadData;
