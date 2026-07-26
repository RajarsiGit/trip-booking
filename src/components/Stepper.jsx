export default function Stepper({ steps, currentStep }) {
  return (
    <ol className="flex items-center gap-1 sm:gap-2">
      {steps.map((label, index) => {
        const stepNum = index + 1;
        const state =
          stepNum < currentStep ? "done" : stepNum === currentStep ? "active" : "upcoming";

        return (
          <li key={label} className="flex flex-1 items-center gap-1 sm:gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition sm:h-8 sm:w-8 ${
                  state === "done"
                    ? "bg-sky-600 text-white"
                    : state === "active"
                      ? "bg-sky-600 text-white ring-4 ring-sky-100 dark:ring-sky-900/40"
                      : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"
                }`}
              >
                {state === "done" ? "✓" : stepNum}
              </span>
              <span
                className={`hidden text-sm font-medium sm:block ${
                  state === "upcoming"
                    ? "text-slate-400 dark:text-slate-500"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {label}
              </span>
            </div>
            {stepNum !== steps.length && (
              <div
                className={`h-0.5 flex-1 rounded transition ${
                  state === "done" ? "bg-sky-600" : "bg-slate-100 dark:bg-slate-800"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
