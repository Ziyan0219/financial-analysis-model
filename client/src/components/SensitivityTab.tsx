/**
 * Sensitivity Analysis Tab Component
 * Design: Cinematic Financial Theater - revealing parameter impacts with dramatic visualization
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { calculateFinancialProjection, type ProjectParameters } from "@/lib/financialCalculations";
import { useState } from "react";

interface SensitivityTabProps {
  parameters: ProjectParameters;
}

export default function SensitivityTab({ parameters }: SensitivityTabProps) {
  // Calculate sensitivity for key parameters
  const calculateSensitivity = (paramName: keyof ProjectParameters, variations: number[]) => {
    return variations.map(variation => {
      const modifiedParams = { ...parameters, [paramName]: variation };
      const results = calculateFinancialProjection(modifiedParams);
      return {
        variation,
        irr: parseFloat((results.irr * 100).toFixed(2)),
        roe: parseFloat((results.averageROE * 100).toFixed(2)),
        npv: parseFloat(results.npv.toFixed(2)),
      };
    });
  };

  // Interest Rate Sensitivity
  const interestRates = [0.02, 0.03, 0.04, 0.05, 0.06, 0.07];
  const interestRateSensitivity = calculateSensitivity('loanInterestRate', interestRates).map(d => ({
    ...d,
    label: `${(d.variation * 100).toFixed(0)}%`,
  }));

  // Revenue Sensitivity (scale all revenue by percentage)
  const revenueScales = [0.7, 0.8, 0.9, 1.0, 1.1, 1.2];
  const revenueSensitivity = revenueScales.map(scale => {
    const scaledRevenue = parameters.annualRevenue.map(r => r * scale);
    const modifiedParams = { ...parameters, annualRevenue: scaledRevenue };
    const results = calculateFinancialProjection(modifiedParams);
    return {
      variation: scale,
      label: `${(scale * 100).toFixed(0)}%`,
      irr: parseFloat((results.irr * 100).toFixed(2)),
      roe: parseFloat((results.averageROE * 100).toFixed(2)),
      npv: parseFloat(results.npv.toFixed(2)),
    };
  });

  // Equity Ratio Sensitivity
  const equityRatios = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7];
  const equityRatioSensitivity = calculateSensitivity('equityRatio', equityRatios).map(d => ({
    ...d,
    label: `${(d.variation * 100).toFixed(0)}%`,
  }));

  return (
    <div className="space-y-6">
      {/* Interest Rate Sensitivity */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Interest Rate Sensitivity</CardTitle>
          <CardDescription>Impact of loan interest rate changes on key metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={interestRateSensitivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="label" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Interest Rate', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--popover-foreground))'
                }}
              />
              <Legend />
              <Bar dataKey="irr" fill="hsl(var(--chart-1))" name="IRR (%)" />
              <Bar dataKey="roe" fill="hsl(var(--chart-2))" name="Avg ROE (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Revenue Sensitivity */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Revenue Sensitivity</CardTitle>
          <CardDescription>Impact of revenue variations on key metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={revenueSensitivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="label" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Revenue Scale', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--popover-foreground))'
                }}
              />
              <Legend />
              <Bar dataKey="irr" fill="hsl(var(--chart-3))" name="IRR (%)" />
              <Bar dataKey="roe" fill="hsl(var(--chart-4))" name="Avg ROE (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Equity Ratio Sensitivity */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Equity Ratio Sensitivity</CardTitle>
          <CardDescription>Impact of equity ratio changes on key metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={equityRatioSensitivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="label" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Equity Ratio', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--popover-foreground))'
                }}
              />
              <Legend />
              <Bar dataKey="irr" fill="hsl(var(--chart-5))" name="IRR (%)" />
              <Bar dataKey="roe" fill="hsl(var(--chart-1))" name="Avg ROE (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Sensitivity Summary Table */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Sensitivity Summary</CardTitle>
          <CardDescription>Key insights from sensitivity analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-muted/30">
              <h4 className="font-semibold text-lg mb-2">Interest Rate Impact</h4>
              <p className="text-sm text-muted-foreground">
                A 1% increase in interest rate from {(parameters.loanInterestRate * 100).toFixed(0)}% to {(parameters.loanInterestRate * 100 + 1).toFixed(0)}% 
                would change IRR by approximately{' '}
                {interestRateSensitivity.length >= 2 
                  ? (interestRateSensitivity[3].irr - interestRateSensitivity[2].irr).toFixed(2)
                  : 'N/A'}% points.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-muted/30">
              <h4 className="font-semibold text-lg mb-2">Revenue Impact</h4>
              <p className="text-sm text-muted-foreground">
                A 10% decrease in revenue would change IRR from{' '}
                {revenueSensitivity.find(d => d.variation === 1.0)?.irr.toFixed(2)}% to{' '}
                {revenueSensitivity.find(d => d.variation === 0.9)?.irr.toFixed(2)}%.
                Revenue is a critical success factor for this project.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-muted/30">
              <h4 className="font-semibold text-lg mb-2">Equity Ratio Impact</h4>
              <p className="text-sm text-muted-foreground">
                Higher equity ratio reduces financial leverage but also reduces risk. 
                At {(parameters.equityRatio * 100).toFixed(0)}% equity, the project achieves a balance between 
                ROE ({(calculateFinancialProjection(parameters).averageROE * 100).toFixed(2)}%) and financial stability.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
