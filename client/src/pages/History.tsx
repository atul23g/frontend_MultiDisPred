import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HealthScoreChart from "@/components/HealthScoreChart";
import { FileText, MessageSquare, Activity, Calendar } from "lucide-react";
import { useLocation } from "wouter";

// TODO: Remove mock data
const mockReports = [
  {
    id: "1",
    fileName: "Blood_Test_Results_2025.pdf",
    task: "heart",
    uploadedAt: new Date("2025-01-15"),
    healthScore: 72,
    riskLevel: "medium" as const,
  },
  {
    id: "2",
    fileName: "Annual_Checkup_Report.pdf",
    task: "general",
    uploadedAt: new Date("2025-01-10"),
    healthScore: 85,
    riskLevel: "low" as const,
  },
  {
    id: "3",
    fileName: "Diabetes_Screening.pdf",
    task: "diabetes",
    uploadedAt: new Date("2025-01-05"),
    healthScore: 65,
    riskLevel: "high" as const,
  },
];

const mockClinicalHighlights = [
  { label: "Blood Pressure", value: "120/80", unit: "mmHg" },
  { label: "Blood Sugar", value: "240", unit: "mg/dL" },
  { label: "Cholesterol", value: "195", unit: "mg/dL" },
  { label: "Heart Rate", value: "75", unit: "bpm" },
];

export default function History() {
  const [, setLocation] = useLocation();

  const getTaskIcon = (task: string) => {
    switch (task) {
      case "heart":
        return <Activity className="h-4 w-4" />;
      case "diabetes":
        return <Activity className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTaskLabel = (task: string) => {
    return task.charAt(0).toUpperCase() + task.slice(1);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Health History</h1>
          <p className="text-muted-foreground">
            View your uploaded reports and health assessments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <HealthScoreChart
              score={72}
              riskLevel="medium"
              topContributors={[
                "High Blood Pressure",
                "Elevated Cholesterol",
                "Low Physical Activity",
                "High Stress Levels"
              ]}
            />
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Latest Clinical Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mockClinicalHighlights.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                      <div className="text-xl font-bold font-mono" data-testid={`value-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
                        {item.value}
                      </div>
                      <div className="text-xs text-muted-foreground">{item.unit}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Your Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockReports.map((report) => (
              <Card key={report.id} className="hover-elevate active-elevate-2 transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {getTaskIcon(report.task)}
                      <Badge variant="secondary">{getTaskLabel(report.task)}</Badge>
                    </div>
                    <Badge
                      variant={
                        report.riskLevel === "low"
                          ? "default"
                          : report.riskLevel === "medium"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {report.riskLevel}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mt-2">{report.fileName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {report.uploadedAt.toLocaleDateString()}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Health Score</span>
                      <span className="text-2xl font-bold" data-testid={`score-${report.id}`}>
                        {report.healthScore}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setLocation("/upload")}
                      data-testid={`button-analyze-${report.id}`}
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      Analyze
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => setLocation("/triage")}
                      data-testid={`button-consult-${report.id}`}
                    >
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Consult
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
