/**
 * Reports Tab Component
 * Design: Cinematic Financial Theater - comprehensive financial statements
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { FinancialResults, ProjectParameters } from "@/lib/financialCalculations";
import { Download, FileText } from "lucide-react";
import { toast } from "sonner";

interface ReportsTabProps {
  results: FinancialResults;
  parameters: ProjectParameters;
}

export default function ReportsTab({ results, parameters }: ReportsTabProps) {
  const handleExportJSON = () => {
    const exportData = {
      parameters,
      results,
      exportDate: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-projection-${parameters.projectName.replace(/\s+/g, '-')}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Report exported successfully');
  };

  const handleExportCSV = () => {
    // Create CSV content
    const headers = ['Year', 'Revenue (excl VAT)', 'Net Profit', 'Cash Flow', 'ROE (%)', 'Financing Balance'];
    const rows = results.annualData.map(d => [
      d.year,
      d.revenueWithoutVAT.toFixed(2),
      d.netProfit.toFixed(2),
      d.cashFlow.toFixed(2),
      (d.roe * 100).toFixed(2),
      d.financingBalance.toFixed(2),
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-projection-${parameters.projectName.replace(/\s+/g, '-')}-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('CSV exported successfully');
  };

  return (
    <div className="space-y-6">
      {/* Export Actions */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Export Reports</CardTitle>
          <CardDescription>Download financial projections in various formats</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Button onClick={handleExportJSON} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export JSON
          </Button>
          <Button onClick={handleExportCSV} variant="outline" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Export CSV
          </Button>
        </CardContent>
      </Card>

      {/* Income Statement */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Income Statement</CardTitle>
          <CardDescription>Annual profit and loss statement (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left p-3 font-semibold">Item</th>
                  {results.annualData.map(d => (
                    <th key={d.year} className="text-right p-3 font-semibold">{d.year}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="p-3 font-medium">Revenue (excl. VAT)</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3">{d.revenueWithoutVAT.toFixed(2)}</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Urban Construction Tax</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.urbanConstructionTax.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Interest Expense</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.interest.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Personnel Cost</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.personnelCost.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Operating Cost</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.operatingCost.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Depreciation</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.depreciation.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Potential Expenses</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.potentialExpense.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b-2 border-border">
                  <td className="p-3 font-semibold">Profit Before Tax</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 font-semibold text-primary">{d.profitBeforeTax.toFixed(2)}</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Income Tax</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.incomeTax.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b-2 border-border bg-muted/20">
                  <td className="p-3 font-bold">Net Profit</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 font-bold text-primary">{d.netProfit.toFixed(2)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Cash Flow Statement */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Cash Flow Statement</CardTitle>
          <CardDescription>Annual cash flow analysis (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left p-3 font-semibold">Item</th>
                  {results.annualData.map(d => (
                    <th key={d.year} className="text-right p-3 font-semibold">{d.year}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="p-3 font-medium">Revenue (incl. VAT)</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3">{d.revenueWithVAT.toFixed(2)}</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: VAT Paid</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.actualVATPaid.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Urban Construction Tax</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.urbanConstructionTax.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Loan Payment</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.principalAndInterest.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Operating Costs</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">
                      ({(d.personnelCost + d.operatingCost + d.potentialExpense).toFixed(2)})
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-6 text-muted-foreground">Less: Income Tax</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 text-muted-foreground">({d.incomeTax.toFixed(2)})</td>
                  ))}
                </tr>
                <tr className="border-b-2 border-border bg-muted/20">
                  <td className="p-3 font-bold">Net Cash Flow</td>
                  {results.annualData.map(d => (
                    <td key={d.year} className="text-right p-3 font-bold text-chart-1">{d.cashFlow.toFixed(2)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Key Financial Ratios */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Key Financial Ratios</CardTitle>
          <CardDescription>Performance metrics and analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">Average ROE</div>
                <div className="text-3xl font-bold text-primary">{(results.averageROE * 100).toFixed(2)}%</div>
              </div>
              
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">IRR</div>
                <div className="text-3xl font-bold text-primary">{(results.irr * 100).toFixed(2)}%</div>
              </div>
              
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">NPV</div>
                <div className="text-3xl font-bold text-primary">{results.npv.toFixed(2)} 万元</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">Payback Period</div>
                <div className="text-3xl font-bold text-primary">{results.paybackPeriod.toFixed(1)} years</div>
              </div>
              
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">Average Cash Flow Ratio</div>
                <div className="text-3xl font-bold text-primary">{(results.averageCashFlowRatio * 100).toFixed(2)}%</div>
              </div>
              
              <div className="p-4 rounded-lg bg-muted/30">
                <div className="text-sm text-muted-foreground">Total Net Profit</div>
                <div className="text-3xl font-bold text-primary">
                  {results.annualData.reduce((sum, d) => sum + d.netProfit, 0).toFixed(2)} 万元
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
