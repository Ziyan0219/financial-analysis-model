import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectParameters } from "@/lib/financialCalculations";

interface SensitivityTabProps {
  parameters: ProjectParameters;
}

export default function SensitivityTab({ parameters }: SensitivityTabProps) {
  return (
    <Card className="shadow-lg border-border/50 bg-white">
      <CardHeader>
        <CardTitle>敏感性分析</CardTitle>
        <CardDescription>测试关键参数如何影响结果</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">敏感性分析功能开发中</p>
      </CardContent>
    </Card>
  );
}
