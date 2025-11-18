import DataValueCard from "../DataValueCard";

export default function DataValueCardExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl">
      <DataValueCard
        label="Blood Pressure"
        value="120/80"
        unit="mmHg"
        confidence={98}
        category="Cardiac"
      />
      <DataValueCard
        label="Blood Sugar"
        value="240"
        unit="mg/dL"
        confidence={92}
        outOfRange={true}
        category="Diabetes"
      />
      <DataValueCard
        label="Cholesterol"
        value="195"
        unit="mg/dL"
        confidence={88}
        category="Cardiac"
      />
    </div>
  );
}
