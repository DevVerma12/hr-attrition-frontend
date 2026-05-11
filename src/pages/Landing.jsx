import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Activity, BrainCircuit, LineChart } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background pattern-boxes overflow-hidden">
      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
            AtriSight
          </span>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-20 pb-32 px-4 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Predict. <span className="text-primary">Understand.</span> Retain.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
            Harness the power of machine learning to identify at-risk employees before they leave. Make data-driven HR decisions to build a happier, more loyal workforce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full" asChild>
              <Link to="/signup">Start Analyzing</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-background/50 backdrop-blur-sm" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 w-full">
          {[
            {
              title: "Predict Risk",
              description: "Our advanced Random Forest ML model predicts the likelihood of attrition per employee with high accuracy.",
              icon: Activity
            },
            {
              title: "Understand Factors",
              description: "Dive deep into the root causes of turnover. See which factors—like income or job role—drive your attrition.",
              icon: BrainCircuit
            },
            {
              title: "Take Action",
              description: "Use interactive dashboards and rich visual reports to formulate retention strategies before it's too late.",
              icon: LineChart
            }
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="bg-card/80 backdrop-blur-md border border-border p-8 rounded-2xl shadow-sm text-left hover:shadow-md transition-shadow"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Landing;
