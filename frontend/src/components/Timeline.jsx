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
            className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-all duration-300 ${
              isCurrent
                ? 'border-[#38734c] bg-[#edf3e9] shadow-sm'
                : isDone
                ? 'border-[#dfe5dc] bg-white'
                : 'border-[#e8e8df] bg-white/70 opacity-60'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {isDone ? (
                <CheckCircle2 className="h-5 w-5 text-[#38734c]" aria-hidden="true" />
              ) : isCurrent ? (
                <Clock className="h-5 w-5 text-[#173f2a]" aria-hidden="true" />
              ) : (
                <Circle className="h-5 w-5 text-[#cbd5c8]" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <p className="text-sm font-bold text-[#173f2a]">{step.title}</p>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#819083]">
                  Step {index + 1}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#526458]">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
