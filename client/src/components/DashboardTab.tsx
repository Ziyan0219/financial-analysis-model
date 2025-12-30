/**
 * Dashboard Tab Component
 * Cinematic design with clear visibility on light background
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
        <Card className="shadow-lg border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">平均ROE</CardTitle>
            <Percent className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {(results.averageROE * 100).toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              净资产收益率
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">IRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {(results.irr * 100).toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              内部收益率
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">NPV</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {results.npv.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              净现值（万元）
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">回收期</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {results.paybackPeriod.toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              年（回本时间）
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Cash Flow & Profit Chart */}
      <Card className="shadow-lg border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl">现金流与净利润趋势</CardTitle>
          <CardDescription>年度财务表现（万元）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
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
              <Bar dataKey="cashFlow" fill="hsl(var(--chart-1))" name="现金流" />
              <Bar dataKey="netProfit" fill="hsl(var(--chart-2))" name="净利润" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Financing Balance Chart */}
      <Card className="shadow-lg border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl">贷款余额变化</CardTitle>
          <CardDescription>未偿还贷款金额（万元）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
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
                name="融资余额"
                dot={{ fill: 'hsl(var(--chart-3))', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ROE Trend Chart */}
      <Card className="shadow-lg border-border/50">
        <CardHeader>
          <CardTitle className="text-2xl">净资产收益率（ROE）趋势</CardTitle>
          <CardDescription>年度ROE及平均基准线（%）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="year" 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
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
                name="平均ROE"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
