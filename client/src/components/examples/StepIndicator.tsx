import StepIndicator from "../StepIndicator";

export default function StepIndicatorExample() {
  const steps = [
    { id: 1, title: "Upload", description: "Upload medical report" },
    { id: 2, title: "Review", description: "Confirm extracted data" },
    { id: 3, title: "Results", description: "View health analysis" },
  ];

  return (
    <div className="p-8 max-w-4xl">
      <StepIndicator steps={steps} currentStep={2} />
    </div>
  );
}
