import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Manual() {
  const [, setLocation] = useLocation();
  const [healthFocus, setHealthFocus] = useState<string>("");

  const handleSubmit = () => {
    // TODO: Remove mock navigation
    console.log("Manual entry submitted");
    setLocation("/history");
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Manual Entry</h1>
          <p className="text-muted-foreground">
            Enter your medical values manually for health analysis
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Health Focus</CardTitle>
            </CardHeader>
            <CardContent>
              <Label htmlFor="health-focus-manual">Select your area of focus</Label>
              <Select value={healthFocus} onValueChange={setHealthFocus}>
                <SelectTrigger id="health-focus-manual" data-testid="select-health-focus">
                  <SelectValue placeholder="Choose health focus area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="heart">Heart Health</SelectItem>
                  <SelectItem value="diabetes">Diabetes</SelectItem>
                  <SelectItem value="parkinsons">Parkinson's Disease</SelectItem>
                  <SelectItem value="general">General Health</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cardiac Values</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="systolic">Systolic Blood Pressure (mmHg)</Label>
                  <Input id="systolic" type="number" placeholder="120" data-testid="input-systolic" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diastolic">Diastolic Blood Pressure (mmHg)</Label>
                  <Input id="diastolic" type="number" placeholder="80" data-testid="input-diastolic" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heart-rate">Heart Rate (bpm)</Label>
                  <Input id="heart-rate" type="number" placeholder="75" data-testid="input-heart-rate" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cholesterol">Total Cholesterol (mg/dL)</Label>
                  <Input id="cholesterol" type="number" placeholder="200" data-testid="input-cholesterol" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blood Work</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="glucose">Blood Glucose (mg/dL)</Label>
                  <Input id="glucose" type="number" placeholder="100" data-testid="input-glucose" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hemoglobin">Hemoglobin (g/dL)</Label>
                  <Input id="hemoglobin" type="number" placeholder="14" data-testid="input-hemoglobin" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="wbc">White Blood Cells (K/μL)</Label>
                  <Input id="wbc" type="number" placeholder="7" data-testid="input-wbc" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="platelets">Platelets (K/μL)</Label>
                  <Input id="platelets" type="number" placeholder="250" data-testid="input-platelets" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleSubmit} disabled={!healthFocus} data-testid="button-submit">
              Analyze Health Data
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
