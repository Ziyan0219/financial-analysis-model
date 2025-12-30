/**
 * Financial Projection System - Main Page
 * Design: Cinematic Financial Theater
 * Deep charcoal with golden highlights, dramatic depth and layering
 */

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { calculateFinancialProjection, getDefaultParameters, type ProjectParameters, type FinancialResults } from "@/lib/financialCalculations";
import ParametersTab from "@/components/ParametersTab";
import DashboardTab from "@/components/DashboardTab";
import AnalysisTab from "@/components/AnalysisTab";
import BreachTab from "@/components/BreachTab";
import SensitivityTab from "@/components/SensitivityTab";
import ReportsTab from "@/components/ReportsTab";

export default function Home() {
  const [parameters, setParameters] = useState<ProjectParameters>(getDefaultParameters());
  const [results, setResults] = useState<FinancialResults | null>(null);

  // Recalculate when parameters change
  useEffect(() => {
    const newResults = calculateFinancialProjection(parameters);
    setResults(newResults);
    
    // Save to localStorage
    localStorage.setItem('financialProjectionParams', JSON.stringify(parameters));
  }, [parameters]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('financialProjectionParams');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setParameters(parsed);
      } catch (e) {
        console.error('Failed to load saved parameters', e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header with cinematic vignette effect */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary tracking-tight">
                Financial Projection System
              </h1>
              <p className="text-muted-foreground mt-1">
                Interactive analysis with real-time parameter adjustment
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Project</div>
              <div className="text-lg font-semibold text-foreground">{parameters.projectName}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content with layered panels */}
      <main className="container py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid grid-cols-6 w-full bg-card/50 backdrop-blur-sm p-1 rounded-lg border border-border/50">
            <TabsTrigger value="parameters" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Parameters
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Analysis
            </TabsTrigger>
            <TabsTrigger value="breach" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Breach
            </TabsTrigger>
            <TabsTrigger value="sensitivity" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Sensitivity
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="parameters" className="space-y-6">
            <ParametersTab parameters={parameters} setParameters={setParameters} />
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-6">
            {results && <DashboardTab results={results} parameters={parameters} />}
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {results && <AnalysisTab results={results} parameters={parameters} />}
          </TabsContent>

          <TabsContent value="breach" className="space-y-6">
            {results && <BreachTab results={results} parameters={parameters} setParameters={setParameters} />}
          </TabsContent>

          <TabsContent value="sensitivity" className="space-y-6">
            {results && <SensitivityTab parameters={parameters} />}
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            {results && <ReportsTab results={results} parameters={parameters} />}
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          Financial Projection System • Real-time Analysis • Breach Scenario Modeling
        </div>
      </footer>
    </div>
  );
}
