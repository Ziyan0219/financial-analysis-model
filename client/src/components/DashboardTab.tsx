/**
 * Dashboard Tab Component
 * Design: Cinematic Financial Theater - spotlight on key metrics with dramatic charts
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { FinancialResults, ProjectParameters } from "@/lib/financialCalculations";
import { TrendingUp, DollarSign, Percent, Calendar } from "lucide-react";

interface DashboardTabProps {
  results: FinancialResults;
  parameters: ProjectParameters;
}

export default function DashboardTab({ results, parameters }: DashboardTabProps) {
  // Prepare chart data
  const chartData = results.annualData.map(d => ({
    year: d.year,
    cashFlow: parseFloat(d.cashFlow.toFixed(2)),
    netProfit: parseFloat(d.netProfit.toFixed(2)),
    financingBalance: parseFloat(d.financingBalance.toFixed(2)),
    roe: parseFloat((d.roe * 100).toFixed(2)),
  }));

  return (
    <div className="space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average ROE</CardTitle>
            <Percent className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {(results.averageROE * 100).toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Return on Equity
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">IRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {(results.irr * 100).toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Internal Rate of Return
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">NPV</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {results.npv.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Net Present Value (万元)
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Payback Period</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {results.paybackPeriod.toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Years to break even
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Cash Flow & Profit Chart */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Cash Flow & Net Profit Trend</CardTitle>
          <CardDescription>Annual financial performance (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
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
              <Bar dataKey="cashFlow" fill="hsl(var(--chart-1))" name="Cash Flow" />
              <Bar dataKey="netProfit" fill="hsl(var(--chart-2))" name="Net Profit" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Financing Balance Chart */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Loan Balance Trend</CardTitle>
          <CardDescription>Outstanding loan amount over time (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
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
              <Line 
                type="monotone" 
                dataKey="financingBalance" 
                stroke="hsl(var(--chart-3))" 
                strokeWidth={3}
                name="Financing Balance"
                dot={{ fill: 'hsl(var(--chart-3))', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ROE Trend Chart */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Return on Equity (ROE) Trend</CardTitle>
          <CardDescription>Annual ROE with average benchmark (%)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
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
              <Line 
                type="monotone" 
                dataKey="roe" 
                stroke="hsl(var(--chart-4))" 
                strokeWidth={3}
                name="ROE (%)"
                dot={{ fill: 'hsl(var(--chart-4))', r: 5 }}
              />
              {/* Average ROE line */}
              <Line 
                type="monotone" 
                dataKey={() => (results.averageROE * 100).toFixed(2)}
                stroke="hsl(var(--destructive))" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Average ROE"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
