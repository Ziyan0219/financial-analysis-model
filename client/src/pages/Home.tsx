import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import ParametersTab from "@/components/ParametersTab";
import DashboardTab from "@/components/DashboardTab";
import AnalysisTab from "@/components/AnalysisTab";
import BreachTab from "@/components/BreachTab";
import SensitivityTab from "@/components/SensitivityTab";
import ReportsTab from "@/components/ReportsTab";
import { ProjectParameters } from "@/lib/financialCalculations";

const defaultParameters: ProjectParameters = {
  projectName: "智慧照明项目",
  startYear: 2024,
  projectDuration: 6,
  totalInvestment: 1900,
  equityRatio: 0.4,
  fixedAssets: 1095.6,
  depreciationYears: 6,
  loanInterestRate: 0.04,
  loanTerm: 4,
  annualRevenue: [877, 618.68, 618.68, 618.68, 618.68, 443.8],
  badDebtRate: 0,
  personnelCostPerYear: 0,
  operatingCostPerYear: 0,
  potentialExpenses: 50,
  vatRate: 0.06,
  incomeTaxRate: 0.25,
  urbanConstructionTaxRate: 0.12,
  deductibleInputVAT: 126.042477876106,
  breachEnabled: false,
  breachMonth: 48,
  terminationFeeRate: 0.3,
};

export default function Home() {
  const [parameters, setParameters] = useState<ProjectParameters>(() => {
    const saved = localStorage.getItem('financialParameters');
    return saved ? JSON.parse(saved) : defaultParameters;
  });

  useEffect(() => {
    localStorage.setItem('financialParameters', JSON.stringify(parameters));
  }, [parameters]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* 页头 */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                财务测算系统
              </h1>
              <p className="text-muted-foreground mt-1">实时参数调整与交互式分析</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">项目</div>
              <div className="text-lg font-semibold">{parameters.projectName}</div>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="container py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 h-auto p-1 bg-white/80 backdrop-blur-sm shadow-md">
            <TabsTrigger value="parameters" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              参数设置
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              仪表盘
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              详细分析
            </TabsTrigger>
            <TabsTrigger value="breach" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              违约分析
            </TabsTrigger>
            <TabsTrigger value="sensitivity" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              敏感性分析
            </TabsTrigger>
            <TabsTrigger value="reports" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white py-3">
              财务报表
            </TabsTrigger>
          </TabsList>

          <TabsContent value="parameters" className="mt-6">
            <ParametersTab parameters={parameters} setParameters={setParameters} />
          </TabsContent>

          <TabsContent value="dashboard" className="mt-6">
            <DashboardTab parameters={parameters} />
          </TabsContent>

          <TabsContent value="analysis" className="mt-6">
            <AnalysisTab parameters={parameters} />
          </TabsContent>

          <TabsContent value="breach" className="mt-6">
            <BreachTab parameters={parameters} setParameters={setParameters} />
          </TabsContent>

          <TabsContent value="sensitivity" className="mt-6">
            <SensitivityTab parameters={parameters} />
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <ReportsTab parameters={parameters} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
