import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ProjectParameters } from "@/lib/financialCalculations";

interface ParametersTabProps {
  parameters: ProjectParameters;
  setParameters: (params: ProjectParameters) => void;
}

export default function ParametersTab({ parameters, setParameters }: ParametersTabProps) {
  const updateParam = (key: keyof ProjectParameters, value: any) => {
    setParameters({ ...parameters, [key]: value });
  };

  const updateRevenueYear = (index: number, value: number) => {
    const newRevenue = [...parameters.annualRevenue];
    newRevenue[index] = value;
    updateParam('annualRevenue', newRevenue);
  };

  return (
    <div className="space-y-6">
      {/* 投资结构 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">投资结构</CardTitle>
          <CardDescription>配置总投资和股权比例</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="totalInvestment">总投资（万元）</Label>
            <Input
              id="totalInvestment"
              type="number"
              value={parameters.totalInvestment}
              onChange={(e) => updateParam('totalInvestment', parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label>股权比例: {(parameters.equityRatio * 100).toFixed(0)}%</Label>
            <Slider
              min={0}
              max={100}
              step={5}
              value={[parameters.equityRatio * 100]}
              onValueChange={([value]) => updateParam('equityRatio', value / 100)}
              className="py-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>股权: {(parameters.totalInvestment * parameters.equityRatio).toFixed(2)} 万元</span>
              <span>贷款: {(parameters.totalInvestment * (1 - parameters.equityRatio)).toFixed(2)} 万元</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fixedAssets">固定资产（万元）</Label>
            <Input
              id="fixedAssets"
              type="number"
              value={parameters.fixedAssets}
              onChange={(e) => updateParam('fixedAssets', parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="depreciationYears">折旧年限</Label>
            <Input
              id="depreciationYears"
              type="number"
              value={parameters.depreciationYears}
              onChange={(e) => updateParam('depreciationYears', parseInt(e.target.value) || 0)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 融资配置 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">融资配置</CardTitle>
          <CardDescription>贷款期限和利率</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>贷款利率: {(parameters.loanInterestRate * 100).toFixed(1)}%</Label>
            <Slider
              min={0}
              max={15}
              step={0.1}
              value={[parameters.loanInterestRate * 100]}
              onValueChange={([value]) => updateParam('loanInterestRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="loanTerm">贷款期限（年）</Label>
            <Input
              id="loanTerm"
              type="number"
              value={parameters.loanTerm}
              onChange={(e) => updateParam('loanTerm', parseInt(e.target.value) || 0)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 收入预测 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">收入预测</CardTitle>
          <CardDescription>年度收入预测（万元，含增值税）</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {parameters.annualRevenue.map((revenue, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`revenue-${index}`}>{parameters.startYear + index}年</Label>
                <Input
                  id={`revenue-${index}`}
                  type="number"
                  value={revenue}
                  onChange={(e) => updateRevenueYear(index, parseFloat(e.target.value) || 0)}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2">
            <Label>坏账率: {(parameters.badDebtRate * 100).toFixed(1)}%</Label>
            <Slider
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

      {/* 成本费用 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">成本费用</CardTitle>
          <CardDescription>年度运营成本（万元）</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="personnelCost">人员成本/年</Label>
            <Input
              id="personnelCost"
              type="number"
              value={parameters.personnelCostPerYear}
              onChange={(e) => updateParam('personnelCostPerYear', parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="operatingCost">运营成本/年</Label>
            <Input
              id="operatingCost"
              type="number"
              value={parameters.operatingCostPerYear}
              onChange={(e) => updateParam('operatingCostPerYear', parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="potentialExpenses">潜在费用/年</Label>
            <Input
              id="potentialExpenses"
              type="number"
              value={parameters.potentialExpenses}
              onChange={(e) => updateParam('potentialExpenses', parseFloat(e.target.value) || 0)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 税务配置 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">税务配置</CardTitle>
          <CardDescription>税率与进项税抵扣</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>增值税率: {(parameters.vatRate * 100).toFixed(0)}%</Label>
            <Slider
              min={0}
              max={20}
              step={1}
              value={[parameters.vatRate * 100]}
              onValueChange={([value]) => updateParam('vatRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label>城建税率: {(parameters.urbanConstructionTaxRate * 100).toFixed(0)}%</Label>
            <Slider
              min={0}
              max={15}
              step={1}
              value={[parameters.urbanConstructionTaxRate * 100]}
              onValueChange={([value]) => updateParam('urbanConstructionTaxRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label>所得税率: {(parameters.incomeTaxRate * 100).toFixed(0)}%</Label>
            <Slider
              min={0}
              max={40}
              step={5}
              value={[parameters.incomeTaxRate * 100]}
              onValueChange={([value]) => updateParam('incomeTaxRate', value / 100)}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deductibleInputVAT">可抵扣进项税（万元）</Label>
            <Input
              id="deductibleInputVAT"
              type="number"
              value={parameters.deductibleInputVAT}
              onChange={(e) => updateParam('deductibleInputVAT', parseFloat(e.target.value) || 0)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 违约设置 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle className="text-2xl">违约设置</CardTitle>
          <CardDescription>配置提前终止场景</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-2">
            <Switch
              id="breachEnabled"
              checked={parameters.breachEnabled}
              onCheckedChange={(checked) => updateParam('breachEnabled', checked)}
            />
            <Label htmlFor="breachEnabled">启用违约分析</Label>
          </div>

          {parameters.breachEnabled && (
            <div className="space-y-2">
              <Label htmlFor="breachMonth">违约月份: {parameters.breachMonth}</Label>
              <Slider
                id="breachMonth"
                min={1}
                max={72}
                step={1}
                value={[parameters.breachMonth]}
                onValueChange={([value]) => updateParam('breachMonth', value)}
                className="py-4"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
