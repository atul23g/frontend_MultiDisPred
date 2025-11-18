import HealthScoreChart from "../HealthScoreChart";

export default function HealthScoreChartExample() {
  return (
    <div className="p-8 max-w-md">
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
  );
}
