import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";

interface DataValueCardProps {
  label: string;
  value: string | number;
  unit?: string;
  confidence?: number;
  outOfRange?: boolean;
  category?: string;
}

export default function DataValueCard({
  label,
  value,
  unit,
  confidence = 100,
  outOfRange = false,
  category,
}: DataValueCardProps) {
  const getConfidenceBadge = () => {
    if (confidence >= 95) {
      return (
        <Badge variant="default" className="gap-1 bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
          <CheckCircle className="h-3 w-3" />
          High
        </Badge>
      );
    } else if (confidence >= 90) {
      return (
        <Badge variant="secondary" className="gap-1 bg-amber-500/20 text-amber-400 border-amber-500/30">
          <AlertTriangle className="h-3 w-3" />
          Medium
        </Badge>
      );
    } else {
      return (
        <Badge variant="destructive" className="gap-1 bg-red-500/20 text-red-400 border-red-500/30">
          <AlertCircle className="h-3 w-3" />
          Low
        </Badge>
      );
    }
  };

  return (
    <Card className={outOfRange ? "border-amber-500/50 bg-amber-500/5" : ""}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="text-sm text-muted-foreground">{label}</div>
          {getConfidenceBadge()}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono" data-testid={`value-${label.toLowerCase().replace(/\s/g, '-')}`}>
            {value}
          </span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>
        {category && (
          <div className="mt-2 text-xs text-muted-foreground">{category}</div>
        )}
        {outOfRange && (
          <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
            <AlertCircle className="h-3 w-3" />
            <span>Out of normal range</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
