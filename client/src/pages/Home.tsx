import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Upload, Brain, History, Shield, Zap, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const features = [
    {
      icon: Upload,
      title: "Easy Upload",
      description: "Upload PDF medical reports with drag-and-drop simplicity",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Advanced AI extracts and analyzes your medical data automatically",
    },
    {
      icon: TrendingUp,
      title: "Health Insights",
      description: "Get personalized health scores and risk assessments",
    },
    {
      icon: Shield,
      title: "Medical Triage",
      description: "Chat with Dr. Intelligence for professional medical guidance",
    },
    {
      icon: History,
      title: "Track Progress",
      description: "Monitor your health journey with detailed history tracking",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Receive immediate analysis and actionable recommendations",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <Activity className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-primary">MediSense AI</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload your medical reports, get AI-powered health predictions, and receive professional
            medical triage advice from Dr. Intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload">
              <Button size="lg" className="gap-2" data-testid="button-get-started">
                <Upload className="h-5 w-5" />
                Get Started
              </Button>
            </Link>
            <Link href="/history">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-history">
                <History className="h-5 w-5" />
                View History
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover-elevate active-elevate-2 transition-all">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Upload Report</h3>
              <p className="text-muted-foreground">
                Upload your medical reports in PDF format with our simple drag-and-drop interface
              </p>
            </div>
            <div className="space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">AI Analysis</h3>
              <p className="text-muted-foreground">
                Our AI extracts medical data and provides comprehensive health analysis
              </p>
            </div>
            <div className="space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Get Insights</h3>
              <p className="text-muted-foreground">
                Receive personalized health insights and chat with Dr. Intelligence
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Take control of your health journey with AI-powered medical analysis
          </p>
          <Link href="/upload">
            <Button size="lg" variant="secondary" className="gap-2" data-testid="button-upload-now">
              <Upload className="h-5 w-5" />
              Upload Your Report Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
