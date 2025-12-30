import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectParameters, calculateFinancialProjection } from "@/lib/financialCalculations";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface ReportsTabProps {
  parameters: ProjectParameters;
}

export default function ReportsTab({ parameters }: ReportsTabProps) {
  const metrics = calculateFinancialProjection(parameters);

  const handleExport = () => {
    const dataStr = JSON.stringify(metrics, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = '财务报表.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-border/50 bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>财务报表</CardTitle>
              <CardDescription>综合财务报表</CardDescription>
            </div>
            <Button onClick={handleExport} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              导出数据
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年份</TableHead>
                <TableHead className="text-right">收入（万元）</TableHead>
                <TableHead className="text-right">净利润（万元）</TableHead>
                <TableHead className="text-right">现金流（万元）</TableHead>
                <TableHead className="text-right">ROE (%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metrics.annualData.map((data, index) => (
                <TableRow key={index}>
                  <TableCell>{parameters.startYear + index}</TableCell>
                  <TableCell className="text-right">{data.revenueWithoutVAT.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{data.netProfit.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{data.cashFlow.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{(data.roe * 100).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
