import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectParameters } from "@/lib/financialCalculations";

interface BreachTabProps {
  parameters: ProjectParameters;
  setParameters: (params: ProjectParameters) => void;
}

export default function BreachTab({ parameters }: BreachTabProps) {
  return (
    <Card className="shadow-lg border-border/50 bg-white">
      <CardHeader>
        <CardTitle>违约分析</CardTitle>
        <CardDescription>模拟提前终止场景</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">请在"参数设置"中启用违约分析功能</p>
      </CardContent>
    </Card>
  );
}
