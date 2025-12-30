/**
 * Analysis Tab Component
 * Design: Cinematic Financial Theater - detailed breakdowns with layered depth
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { FinancialResults, ProjectParameters } from "@/lib/financialCalculations";

interface AnalysisTabProps {
  results: FinancialResults;
  parameters: ProjectParameters;
}

export default function AnalysisTab({ results, parameters }: AnalysisTabProps) {
  // Revenue & Tax Structure
  const revenueTaxData = results.annualData.map(d => ({
    year: d.year,
    revenue: parseFloat(d.revenueWithoutVAT.toFixed(2)),
    vat: parseFloat(d.actualVATPaid.toFixed(2)),
    urbanTax: parseFloat(d.urbanConstructionTax.toFixed(2)),
    incomeTax: parseFloat(d.incomeTax.toFixed(2)),
  }));

  // Cost Breakdown for first year
  const firstYearCosts = results.annualData[0];
  const costBreakdownData = [
    { name: 'Personnel', value: firstYearCosts.personnelCost },
    { name: 'Operating', value: firstYearCosts.operatingCost },
    { name: 'Depreciation', value: firstYearCosts.depreciation },
    { name: 'Potential', value: firstYearCosts.potentialExpense },
    { name: 'Interest', value: firstYearCosts.interest },
  ].filter(item => item.value > 0);

  const COLORS = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
  ];

  return (
    <div className="space-y-6">
      {/* Revenue & Tax Structure */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Revenue & Tax Structure</CardTitle>
          <CardDescription>Annual revenue and tax breakdown (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={revenueTaxData}>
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
              <Bar dataKey="revenue" fill="hsl(var(--chart-1))" name="Revenue (excl. VAT)" />
              <Bar dataKey="vat" fill="hsl(var(--chart-2))" name="VAT Paid" />
              <Bar dataKey="urbanTax" fill="hsl(var(--chart-3))" name="Urban Tax" />
              <Bar dataKey="incomeTax" fill="hsl(var(--chart-4))" name="Income Tax" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Cost Breakdown */}
      {costBreakdownData.length > 0 && (
        <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Cost Breakdown</CardTitle>
            <CardDescription>First year cost structure (万元)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={costBreakdownData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {costBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--popover-foreground))'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Detailed Annual Table */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Detailed Annual Financials</CardTitle>
          <CardDescription>Complete breakdown by year (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-semibold">Year</th>
                  <th className="text-right p-3 font-semibold">Revenue</th>
                  <th className="text-right p-3 font-semibold">Net Profit</th>
                  <th className="text-right p-3 font-semibold">Cash Flow</th>
                  <th className="text-right p-3 font-semibold">ROE</th>
                  <th className="text-right p-3 font-semibold">Loan Balance</th>
                </tr>
              </thead>
              <tbody>
                {results.annualData.map((data, index) => (
                  <tr key={index} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-medium">{data.year}</td>
                    <td className="text-right p-3">{data.revenueWithoutVAT.toFixed(2)}</td>
                    <td className="text-right p-3 text-primary">{data.netProfit.toFixed(2)}</td>
                    <td className="text-right p-3 text-chart-1">{data.cashFlow.toFixed(2)}</td>
                    <td className="text-right p-3">{(data.roe * 100).toFixed(2)}%</td>
                    <td className="text-right p-3">{data.financingBalance.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border font-semibold">
                  <td className="p-3">Average</td>
                  <td className="text-right p-3">
                    {(results.annualData.reduce((sum, d) => sum + d.revenueWithoutVAT, 0) / results.annualData.length).toFixed(2)}
                  </td>
                  <td className="text-right p-3 text-primary">
                    {(results.annualData.reduce((sum, d) => sum + d.netProfit, 0) / results.annualData.length).toFixed(2)}
                  </td>
                  <td className="text-right p-3 text-chart-1">
                    {(results.annualData.reduce((sum, d) => sum + d.cashFlow, 0) / results.annualData.length).toFixed(2)}
                  </td>
                  <td className="text-right p-3">{(results.averageROE * 100).toFixed(2)}%</td>
                  <td className="text-right p-3">-</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
