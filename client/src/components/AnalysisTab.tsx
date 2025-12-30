import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectParameters, calculateFinancialProjection } from "@/lib/financialCalculations";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AnalysisTabProps {
  parameters: ProjectParameters;
}

export default function AnalysisTab({ parameters }: AnalysisTabProps) {
  const metrics = calculateFinancialProjection(parameters);
  
  const revenueData = metrics.annualData.map((data, index) => ({
    年份: parameters.startYear + index,
    收入: data.revenueWithoutVAT,
    增值税: data.actualVATPaid,
    城建税: data.urbanConstructionTax,
    所得税: data.incomeTax,
  }));

  const firstYearCosts = [
    { name: '折旧', value: metrics.annualData[0].depreciation },
    { name: '人员成本', value: parameters.personnelCostPerYear },
    { name: '运营成本', value: parameters.operatingCostPerYear },
    { name: '潜在费用', value: parameters.potentialExpenses },
  ];

  const COLORS = ['rgb(59, 130, 246)', 'rgb(249, 115, 22)', 'rgb(14, 165, 233)', 'rgb(168, 85, 247)'];

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle>收入与税务结构</CardTitle>
          <CardDescription>年度收入与税务明细（万元）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="年份" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="收入" fill="rgb(59, 130, 246)" name="收入（不含增值税）" />
              <Bar dataKey="增值税" fill="rgb(249, 115, 22)" name="已缴增值税" />
              <Bar dataKey="城建税" fill="rgb(14, 165, 233)" name="城建税" />
              <Bar dataKey="所得税" fill="rgb(168, 85, 247)" name="所得税" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <CardTitle>成本构成</CardTitle>
          <CardDescription>首年成本结构（万元）</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={firstYearCosts}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {firstYearCosts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
