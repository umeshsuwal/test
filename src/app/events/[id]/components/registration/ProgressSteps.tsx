interface ProgressStepsProps {
  currentStep: number;
  totalSteps: number;
  eventType: string;
  isPaidEvent: boolean;
}

export default function ProgressSteps({
  currentStep,
  totalSteps,
  eventType,
  isPaidEvent,
}: ProgressStepsProps) {
  const getStepLabel = (step: number) => {
    // Step labels for hackathons
    if (eventType.includes("hackathon")) {
      if (step === 1) return "Personal";
      if (step === 2) return "Event Specific";
      if (step === 3) return "Team Details";
      if (isPaidEvent && step === 4) return "Payment";
      return "Review";
    }

    // Step labels for non-hackathons
    if (step === 1) return "Personal";
    if (step === 2) return "Event Specific";
    if (isPaidEvent && step === 3) return "Payment";
    return "Review";
  };

  return (
    <div className="flex items-center justify-between mb-2 mt-4 relative">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
        <div key={step} className="flex flex-col items-center z-10">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep >= step
                ? "bg-blue-600 text-white"
                : "bg-slate-200 text-slate-400"
            } font-medium`}
          >
            {step}
          </div>
          <span className="text-xs mt-1 text-slate-500 text-center">
            {getStepLabel(step)}
          </span>
        </div>
      ))}

      {/* progress line */}
      <div className="flex-1 h-0.5 bg-slate-200 mx-2 absolute top-4 left-6 right-6 -z-10">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{
            width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%`,
          }}
        ></div>
      </div>
    </div>
  );
}
