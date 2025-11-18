import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HealthScoreChart from "@/components/HealthScoreChart";
import DataValueCard from "@/components/DataValueCard";
import { MessageSquare, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

// TODO: Remove mock data
const mockAnalysisResults: {
  healthScore: number;
  riskLevel: "low" | "medium" | "high";
  topContributors: string[];
  extractedData: Array<{
    label: string;
    value: string | number;
    unit?: string;
    status: "perfect" | "out_of_range" | "extreme";
    category?: string;
  }>;
} = {
  healthScore: 72,
  riskLevel: "medium",
  topContributors: [
    "High Blood Pressure",
    "Elevated Cholesterol",
    "Low Physical Activity",
    "High Stress Levels"
  ],
  extractedData: [
    { label: "Blood Pressure", value: "120/80", unit: "mmHg", status: "perfect" as const, category: "Cardiac" },
    { label: "Heart Rate", value: "75", unit: "bpm", status: "perfect" as const, category: "Cardiac" },
    { label: "Blood Sugar", value: "240", unit: "mg/dL", status: "extreme" as const, category: "Diabetes" },
    { label: "Cholesterol", value: "195", unit: "mg/dL", status: "out_of_range" as const, category: "Cardiac" },
    { label: "Hemoglobin", value: "14.2", unit: "g/dL", status: "perfect" as const, category: "CBC" },
    { label: "White Blood Cells", value: "7.5", unit: "K/μL", status: "perfect" as const, category: "CBC" },
  ]
};

export default function Results() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Health Analysis Results</h1>
            <p className="text-muted-foreground">
              Your comprehensive health assessment based on the uploaded report
            </p>
          </div>
          <Button onClick={() => setLocation("/triage")} className="gap-2" data-testid="button-consult-ai">
            <MessageSquare className="h-4 w-4" />
            Consult Dr. Intelligence
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <HealthScoreChart
              score={mockAnalysisResults.healthScore}
              riskLevel={mockAnalysisResults.riskLevel}
              topContributors={mockAnalysisResults.topContributors}
            />
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Analysis Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  {mockAnalysisResults.riskLevel === "high" ? (
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Overall Health Status</h3>
                    <p className="text-sm text-muted-foreground">
                      Your health score is <strong>{mockAnalysisResults.healthScore}/100</strong>, indicating{" "}
                      <Badge variant={mockAnalysisResults.riskLevel === "high" ? "destructive" : "secondary"}>
                        {mockAnalysisResults.riskLevel} risk
                      </Badge>
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">Key Recommendations</h4>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Schedule a follow-up with your healthcare provider for elevated blood sugar</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Monitor your cholesterol levels and consider dietary modifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Maintain your current blood pressure through healthy lifestyle choices</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t">
                  <Button variant="outline" onClick={() => setLocation("/history")} className="w-full gap-2" data-testid="button-view-history">
                    <FileText className="h-4 w-4" />
                    View All Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Medical Values</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockAnalysisResults.extractedData.map((data, idx) => (
                <DataValueCard key={idx} {...data} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
