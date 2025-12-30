import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectParameters, calculateFinancialProjection } from "@/lib/financialCalculations";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, DollarSign, Calendar, Percent } from "lucide-react";

interface DashboardTabProps {
  parameters: ProjectParameters;
}

export default function DashboardTab({ parameters }: DashboardTabProps) {
  const metrics = calculateFinancialProjection(parameters);
  
  const chartData = metrics.annualData.map((data, index) => ({
    年份: parameters.startYear + index,
    现金流: data.cashFlow,
    净利润: data.netProfit,
    贷款余额: data.financingBalance,
    ROE: data.roe * 100,
  }));

  return (
    <div className="space-y-6">
      {/* 关键指标卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均ROE</CardTitle>
            <Percent className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{(metrics.averageROE * 100).toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground mt-1">净资产收益率</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">IRR</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{(metrics.irr * 100).toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground mt-1">内部收益率</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">NPV</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{metrics.npv.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">净现值（万元）</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">回收期</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{metrics.paybackPeriod.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground mt-1">年（回本时间）</p>
          </CardContent>
        </Card>
      </div>

      {/* 图表 */}
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle>现金流与净利润趋势</CardTitle>
          <CardDescription>年度财务表现（万元）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="年份" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="现金流" fill="rgb(59, 130, 246)" />
              <Bar dataKey="净利润" fill="rgb(249, 115, 22)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader>
            <CardTitle>贷款余额变化</CardTitle>
            <CardDescription>未偿还贷款金额（万元）</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="年份" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="贷款余额" stroke="rgb(14, 165, 233)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-border/50 bg-white">
          <CardHeader>
            <CardTitle>净资产收益率（ROE）趋势</CardTitle>
            <CardDescription>年度ROE及平均基准线（%）</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="年份" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="ROE" stroke="rgb(59, 130, 246)" strokeWidth={2} name="ROE (%)" />
                <Line type="monotone" dataKey={() => metrics.averageROE * 100} stroke="rgb(249, 115, 22)" strokeWidth={2} strokeDasharray="5 5" name="平均ROE" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
