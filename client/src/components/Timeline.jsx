import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function Timeline({ steps, activeStepIndex }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => {
        const isDone = index < activeStepIndex;
        const isCurrent = index === activeStepIndex;

        return (
          <li
            key={step.title}
            className={`flex items-start gap-3 rounded-xl border p-3 transition-all duration-300 ${
              isCurrent
                ? 'border-sky-300 bg-sky-50 shadow-sm'
                : isDone
                ? 'border-emerald-200 bg-emerald-50/50'
                : 'border-slate-200 bg-white opacity-60'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {isDone ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              ) : isCurrent ? (
                <Clock className="h-5 w-5 text-sky-700" aria-hidden="true" />
              ) : (
                <Circle className="h-5 w-5 text-slate-300" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="text-sm font-bold text-slate-900">{step.title}</p>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Step {index + 1}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
