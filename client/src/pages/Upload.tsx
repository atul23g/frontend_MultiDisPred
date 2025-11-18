import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import StepIndicator from "@/components/StepIndicator";
import UploadZone from "@/components/UploadZone";
import DataValueCard from "@/components/DataValueCard";
import { useLocation } from "wouter";
import { ArrowRight, ArrowLeft } from "lucide-react";

const steps = [
  { id: 1, title: "Upload", description: "Upload medical report" },
  { id: 2, title: "Review", description: "Confirm extracted data" },
  { id: 3, title: "Complete", description: "Lifestyle & symptoms" },
];

// TODO: Remove mock data
const mockExtractedData = [
  { label: "Blood Pressure", value: "120/80", unit: "mmHg", confidence: 98, category: "Cardiac" },
  { label: "Heart Rate", value: "75", unit: "bpm", confidence: 99, category: "Cardiac" },
  { label: "Blood Sugar", value: "240", unit: "mg/dL", confidence: 92, outOfRange: true, category: "Diabetes" },
  { label: "Cholesterol", value: "195", unit: "mg/dL", confidence: 88, category: "Cardiac" },
  { label: "Hemoglobin", value: "14.2", unit: "g/dL", confidence: 96, category: "CBC" },
  { label: "White Blood Cells", value: "7.5", unit: "K/μL", confidence: 94, category: "CBC" },
];

const symptoms = [
  "Chest Pain", "Shortness of Breath", "Fatigue", "Dizziness",
  "Headache", "Nausea", "Irregular Heartbeat", "Swelling"
];

export default function Upload() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState<File>();
  const [healthFocus, setHealthFocus] = useState<string>("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // TODO: Remove mock navigation
      setLocation("/history");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Upload Medical Report</h1>
          <p className="text-muted-foreground">
            Upload your medical report and get AI-powered health insights
          </p>
        </div>

        <StepIndicator steps={steps} currentStep={currentStep} />

        {currentStep === 1 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Health Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <Label htmlFor="health-focus">What would you like to focus on?</Label>
                <Select value={healthFocus} onValueChange={setHealthFocus}>
                  <SelectTrigger id="health-focus" data-testid="select-health-focus">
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

            <UploadZone onFileSelect={setSelectedFile} selectedFile={selectedFile} />

            <div className="flex justify-end">
              <Button
                onClick={handleNext}
                disabled={!selectedFile || !healthFocus}
                data-testid="button-next"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Extracted Medical Data</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Review the data extracted from your report. Values are grouped by confidence level.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-emerald-500">High Confidence (≥95%)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockExtractedData.filter(d => (d.confidence || 0) >= 95).map((data, idx) => (
                        <DataValueCard key={idx} {...data} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-amber-500">Medium Confidence (≥90%)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockExtractedData.filter(d => (d.confidence || 0) >= 90 && (d.confidence || 0) < 95).map((data, idx) => (
                        <DataValueCard key={idx} {...data} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-red-500">Low Confidence (&lt;90%)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mockExtractedData.filter(d => (d.confidence || 0) < 90).map((data, idx) => (
                        <DataValueCard key={idx} {...data} />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack} data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={handleNext} data-testid="button-next">
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lifestyle Factors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="smoking">Smoking Status</Label>
                    <Select>
                      <SelectTrigger id="smoking" data-testid="select-smoking">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never</SelectItem>
                        <SelectItem value="former">Former</SelectItem>
                        <SelectItem value="current">Current</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="alcohol">Alcohol Consumption</Label>
                    <Select>
                      <SelectTrigger id="alcohol" data-testid="select-alcohol">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="occasional">Occasional</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="heavy">Heavy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="exercise">Exercise Frequency</Label>
                    <Select>
                      <SelectTrigger id="exercise" data-testid="select-exercise">
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="1-2">1-2 times/week</SelectItem>
                        <SelectItem value="3-4">3-4 times/week</SelectItem>
                        <SelectItem value="5+">5+ times/week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sleep">Sleep Duration</Label>
                    <Input id="sleep" type="number" placeholder="Hours per night" data-testid="input-sleep" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Current Symptoms</CardTitle>
                <p className="text-sm text-muted-foreground">Select any symptoms you're experiencing</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {symptoms.map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-2">
                      <Checkbox
                        id={symptom}
                        checked={selectedSymptoms.includes(symptom)}
                        onCheckedChange={() => toggleSymptom(symptom)}
                        data-testid={`checkbox-${symptom.toLowerCase().replace(/\s/g, '-')}`}
                      />
                      <label htmlFor={symptom} className="text-sm cursor-pointer">
                        {symptom}
                      </label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handleBack} data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button onClick={handleNext} data-testid="button-complete">
                Complete & Analyze
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
