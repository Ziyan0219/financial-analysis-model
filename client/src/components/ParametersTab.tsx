/**
 * Parameters Tab Component
 * Design: Cinematic Financial Theater - dramatic input forms with spotlight focus
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import type { ProjectParameters } from "@/lib/financialCalculations";

interface ParametersTabProps {
  parameters: ProjectParameters;
  setParameters: (params: ProjectParameters) => void;
}

export default function ParametersTab({ parameters, setParameters }: ParametersTabProps) {
  const updateParam = <K extends keyof ProjectParameters>(key: K, value: ProjectParameters[K]) => {
    setParameters({ ...parameters, [key]: value });
  };

  const updateRevenueYear = (index: number, value: number) => {
    const newRevenue = [...parameters.annualRevenue];
    newRevenue[index] = value;
    updateParam('annualRevenue', newRevenue);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Investment Structure */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Investment Structure</CardTitle>
          <CardDescription>Configure total investment and equity ratio</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="totalInvestment">Total Investment (万元)</Label>
            <Input
              id="totalInvestment"
              type="number"
              value={parameters.totalInvestment}
              onChange={(e) => updateParam('totalInvestment', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="equityRatio">Equity Ratio: {(parameters.equityRatio * 100).toFixed(0)}%</Label>
            <Slider
              id="equityRatio"
              min={0}
              max={100}
              step={5}
              value={[parameters.equityRatio * 100]}
              onValueChange={([value]) => updateParam('equityRatio', value / 100)}
              className="py-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Equity: {(parameters.totalInvestment * parameters.equityRatio).toFixed(2)} 万元</span>
              <span>Loan: {(parameters.totalInvestment * (1 - parameters.equityRatio)).toFixed(2)} 万元</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fixedAssets">Fixed Assets (万元)</Label>
            <Input
              id="fixedAssets"
              type="number"
              value={parameters.fixedAssets}
              onChange={(e) => updateParam('fixedAssets', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="depreciationYears">Depreciation Years</Label>
            <Input
              id="depreciationYears"
              type="number"
              value={parameters.depreciationYears}
              onChange={(e) => updateParam('depreciationYears', parseInt(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Financing Configuration */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Financing Configuration</CardTitle>
          <CardDescription>Loan terms and interest rate</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="loanInterestRate">Loan Interest Rate: {(parameters.loanInterestRate * 100).toFixed(1)}%</Label>
            <Slider
              id="loanInterestRate"
              min={0}
              max={15}
              step={0.1}
              value={[parameters.loanInterestRate * 100]}
              onValueChange={([value]) => updateParam('loanInterestRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="loanTerm">Loan Term (years)</Label>
            <Input
              id="loanTerm"
              type="number"
              value={parameters.loanTerm}
              onChange={(e) => updateParam('loanTerm', parseInt(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Revenue Projections */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-2xl">Revenue Projections</CardTitle>
          <CardDescription>Annual revenue forecast (万元, including VAT)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {parameters.annualRevenue.map((revenue, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`revenue-${index}`}>Year {parameters.startYear + index}</Label>
                <Input
                  id={`revenue-${index}`}
                  type="number"
                  value={revenue}
                  onChange={(e) => updateRevenueYear(index, parseFloat(e.target.value) || 0)}
                  className="bg-input/50"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2">
            <Label htmlFor="badDebtRate">Bad Debt Rate: {(parameters.badDebtRate * 100).toFixed(1)}%</Label>
            <Slider
              id="badDebtRate"
              min={0}
              max={20}
              step={0.5}
              value={[parameters.badDebtRate * 100]}
              onValueChange={([value]) => updateParam('badDebtRate', value / 100)}
              className="py-4"
            />
          </div>
        </CardContent>
      </Card>

      {/* Costs & Expenses */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Costs & Expenses</CardTitle>
          <CardDescription>Annual operating costs (万元)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="personnelCost">Personnel Cost / Year</Label>
            <Input
              id="personnelCost"
              type="number"
              value={parameters.personnelCostPerYear}
              onChange={(e) => updateParam('personnelCostPerYear', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operatingCost">Operating Cost / Year</Label>
            <Input
              id="operatingCost"
              type="number"
              value={parameters.operatingCostPerYear}
              onChange={(e) => updateParam('operatingCostPerYear', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="potentialExpenses">Potential Expenses / Year</Label>
            <Input
              id="potentialExpenses"
              type="number"
              value={parameters.potentialExpenses}
              onChange={(e) => updateParam('potentialExpenses', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tax Configuration */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Tax Configuration</CardTitle>
          <CardDescription>Tax rates and deductible VAT</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="vatRate">VAT Rate: {(parameters.vatRate * 100).toFixed(0)}%</Label>
            <Slider
              id="vatRate"
              min={0}
              max={20}
              step={1}
              value={[parameters.vatRate * 100]}
              onValueChange={([value]) => updateParam('vatRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="incomeTaxRate">Income Tax Rate: {(parameters.incomeTaxRate * 100).toFixed(0)}%</Label>
            <Slider
              id="incomeTaxRate"
              min={0}
              max={40}
              step={1}
              value={[parameters.incomeTaxRate * 100]}
              onValueChange={([value]) => updateParam('incomeTaxRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="urbanConstructionTaxRate">Urban Construction Tax Rate: {(parameters.urbanConstructionTaxRate * 100).toFixed(0)}%</Label>
            <Slider
              id="urbanConstructionTaxRate"
              min={0}
              max={20}
              step={1}
              value={[parameters.urbanConstructionTaxRate * 100]}
              onValueChange={([value]) => updateParam('urbanConstructionTaxRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deductibleInputVAT">Deductible Input VAT (万元)</Label>
            <Input
              id="deductibleInputVAT"
              type="number"
              value={parameters.deductibleInputVAT}
              onChange={(e) => updateParam('deductibleInputVAT', parseFloat(e.target.value) || 0)}
              className="bg-input/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Breach Scenario */}
      <Card className="shadow-2xl border-border/50 bg-card/90 backdrop-blur-sm lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-2xl">Breach Scenario</CardTitle>
          <CardDescription>Configure contract breach parameters</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="breachEnabled">Enable Breach Analysis</Label>
            <Switch
              id="breachEnabled"
              checked={parameters.breachEnabled}
              onCheckedChange={(checked) => updateParam('breachEnabled', checked)}
            />
          </div>

          {parameters.breachEnabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="breachMonth">Breach Month: Month {parameters.breachMonth}</Label>
                <Slider
                  id="breachMonth"
                  min={1}
                  max={parameters.projectDuration * 12}
                  step={1}
                  value={[parameters.breachMonth]}
                  onValueChange={([value]) => updateParam('breachMonth', value)}
                  className="py-4"
                />
                <div className="text-sm text-muted-foreground">
                  Year {Math.floor(parameters.breachMonth / 12) + 1}, Month {(parameters.breachMonth % 12) || 12}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="terminationFeeRate">Termination Fee Rate: {(parameters.terminationFeeRate * 100).toFixed(0)}%</Label>
                <Slider
                  id="terminationFeeRate"
                  min={0}
                  max={100}
                  step={5}
                  value={[parameters.terminationFeeRate * 100]}
                  onValueChange={([value]) => updateParam('terminationFeeRate', value / 100)}
                  className="py-4"
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
