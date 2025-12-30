/**
 * Breach Analysis Tab Component
 * Design: Cinematic Financial Theater - dramatic visualization of breach scenarios
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import type { FinancialResults, ProjectParameters } from "@/lib/financialCalculations";
import { AlertTriangle, DollarSign } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface BreachTabProps {
  results: FinancialResults;
  parameters: ProjectParameters;
  setParameters: (params: ProjectParameters) => void;
}

export default function BreachTab({ results, parameters, setParameters }: BreachTabProps) {
  if (!results.breachAnalysis) {
    return (
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-muted-foreground" />
            Breach Analysis Disabled
          </CardTitle>
          <CardDescription>Enable breach analysis in the Parameters tab to view this section</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const breach = results.breachAnalysis;

  // Breach profit/loss breakdown
  const breachBreakdownData = [
    { name: 'Termination Fee', value: breach.terminationFee, color: 'hsl(var(--chart-5))' },
    { name: 'Facility Compensation', value: breach.facilityCostCompensation, color: 'hsl(var(--chart-5))' },
    { name: 'Accumulated Cash Flow', value: breach.accumulatedCashFlow, color: 'hsl(var(--chart-5))' },
    { name: 'Loan Balance', value: -breach.loanBalance, color: 'hsl(var(--destructive))' },
    { name: 'Equity Investment', value: -(parameters.totalInvestment * parameters.equityRatio), color: 'hsl(var(--destructive))' },
  ];

  return (
    <div className="space-y-6">
      {/* Breach Control */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Breach Scenario Control</CardTitle>
          <CardDescription>Adjust breach timing to see impact on financial outcomes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="breachMonth">Breach Month: Month {parameters.breachMonth}</Label>
            <Slider
              id="breachMonth"
              min={1}
              max={parameters.projectDuration * 12}
              step={1}
              value={[parameters.breachMonth]}
              onValueChange={([value]) => setParameters({ ...parameters, breachMonth: value })}
              className="py-4"
            />
            <div className="text-sm text-muted-foreground">
              Year {Math.floor(parameters.breachMonth / 12) + 1}, Month {(parameters.breachMonth % 12) || 12} 
              {' '}(from project start in {parameters.startYear})
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Breach Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Result (vs Equity)</CardTitle>
            <DollarSign className={`h-4 w-4 ${breach.netResult >= 0 ? 'text-chart-5' : 'text-destructive'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${breach.netResult >= 0 ? 'text-chart-5' : 'text-destructive'}`}>
              {breach.netResult >= 0 ? '+' : ''}{breach.netResult.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              万元 (Compensation + Cash Flow - Loan - Equity)
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-2xl border-border/50 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net Result (vs Total Investment)</CardTitle>
            <DollarSign className={`h-4 w-4 ${breach.netResultVsInvestment >= 0 ? 'text-chart-5' : 'text-destructive'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${breach.netResultVsInvestment >= 0 ? 'text-chart-5' : 'text-destructive'}`}>
              {breach.netResultVsInvestment >= 0 ? '+' : ''}{breach.netResultVsInvestment.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              万元 (Compensation + Cash Flow - Total Investment)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Breach Breakdown Chart */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Breach Profit/Loss Breakdown</CardTitle>
          <CardDescription>Components of breach scenario outcome (万元)</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={breachBreakdownData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                type="number"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                type="category"
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                width={180}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  color: 'hsl(var(--popover-foreground))'
                }}
              />
              <ReferenceLine x={0} stroke="hsl(var(--border))" strokeWidth={2} />
              <Bar dataKey="value" fill="hsl(var(--chart-1))">
                {breachBreakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Breach Details Table */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Breach Scenario Details</CardTitle>
          <CardDescription>Complete breakdown of breach compensation and costs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/30">
              <div>
                <div className="text-sm text-muted-foreground">Termination Fee</div>
                <div className="text-2xl font-semibold text-chart-5">+{breach.terminationFee.toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {(parameters.terminationFeeRate * 100).toFixed(0)}% of remaining revenue
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Facility Cost Compensation</div>
                <div className="text-2xl font-semibold text-chart-5">+{breach.facilityCostCompensation.toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Proportional to remaining project duration
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-muted/30">
              <div>
                <div className="text-sm text-muted-foreground">Accumulated Cash Flow</div>
                <div className="text-2xl font-semibold text-chart-5">+{breach.accumulatedCashFlow.toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Cash received up to breach point
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Loan Balance at Breach</div>
                <div className="text-2xl font-semibold text-destructive">-{breach.loanBalance.toFixed(2)}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Outstanding loan to be repaid
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/30">
              <div className="text-sm text-muted-foreground">Equity Investment</div>
              <div className="text-2xl font-semibold text-destructive">
                -{(parameters.totalInvestment * parameters.equityRatio).toFixed(2)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Initial equity capital invested
              </div>
            </div>

            <div className="p-4 rounded-lg bg-primary/10 border-2 border-primary/50">
              <div className="text-sm text-muted-foreground">Final Net Result</div>
              <div className={`text-3xl font-bold ${breach.netResult >= 0 ? 'text-chart-5' : 'text-destructive'}`}>
                {breach.netResult >= 0 ? '+' : ''}{breach.netResult.toFixed(2)} 万元
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                {breach.netResult >= 0 
                  ? 'Breach results in net profit' 
                  : 'Breach results in net loss'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
