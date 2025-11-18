import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface HealthScoreChartProps {
  score: number;
  riskLevel: "low" | "medium" | "high";
  topContributors?: string[];
}

export default function HealthScoreChart({ score, riskLevel, topContributors = [] }: HealthScoreChartProps) {
  const getColor = () => {
    if (riskLevel === "low") return "text-emerald-500";
    if (riskLevel === "medium") return "text-amber-500";
    return "text-red-500";
  };

  const getStrokeColor = () => {
    if (riskLevel === "low") return "#10b981";
    if (riskLevel === "medium") return "#f59e0b";
    return "#ef4444";
  };

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Health Score</span>
          <Badge variant={riskLevel === "low" ? "default" : riskLevel === "medium" ? "secondary" : "destructive"}>
            {riskLevel === "low" && <TrendingUp className="h-3 w-3 mr-1" />}
            {riskLevel === "medium" && <Minus className="h-3 w-3 mr-1" />}
            {riskLevel === "high" && <TrendingDown className="h-3 w-3 mr-1" />}
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative">
          <svg width="200" height="200" className="transform -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="12"
            />
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke={getStrokeColor()}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <div className={`text-5xl font-bold ${getColor()}`} data-testid="text-health-score">
              {score}
            </div>
            <div className="text-sm text-muted-foreground">out of 100</div>
          </div>
        </div>

        {topContributors.length > 0 && (
          <div className="w-full space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Top Risk Factors</h4>
            <div className="space-y-1">
              {topContributors.slice(0, 4).map((contributor, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-foreground/80">{contributor}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
