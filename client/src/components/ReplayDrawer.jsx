import { useState } from 'react';
import { X, RotateCcw, ChevronRight, Sparkles } from 'lucide-react';
import Timeline from './Timeline';

const SCENARIOS = {
  A: {
    id: 'A',
    name: 'Scenario A: Farmer Confirms',
    shortDesc: 'Farmer listens to Hindi advisory and taps Done / हो गया.',
    steps: [
      {
        title: 'Afternoon Forecast',
        description: 'EventBridge triggers frost-evaluator using historical frost-night fixture.',
        patch: { status: 'PENDING_VOICE', familyEscalated: false },
      },
      {
        title: 'Frost Risk Detected',
        description: 'minTempC: 1.5°C evaluated as HIGH risk with MEDIUM confidence.',
        patch: { status: 'PENDING_VOICE', familyEscalated: false },
      },
      {
        title: 'Hindi Voice Advisory Generated',
        description: 'voice-nudge-worker synthesizes Hindi audio via Amazon Polly.',
        patch: { status: 'ALERT_SENT', familyEscalated: false },
      },
      {
        title: 'Farmer Plays Audio',
        description: 'Farmer listens to the Hindi light-irrigation advisory.',
        patch: { status: 'PENDING_CONFIRMATION', familyEscalated: false },
      },
      {
        title: 'Farmer Clicks Done / हो गया',
        description: 'action-handler receives alertId and saves confirmation.',
        patch: { status: 'CONFIRMED', familyEscalated: false },
      },
      {
        title: 'Status Changes to CONFIRMED',
        description: 'Record updated in DynamoDB; no family escalation needed.',
        patch: { status: 'CONFIRMED', familyEscalated: false },
      },
    ],
  },
  B: {
    id: 'B',
    name: 'Scenario B: Missed Alert & Escalation',
    shortDesc: 'Farmer misses the advisory; system triggers family escalation.',
    steps: [
      {
        title: 'Afternoon Forecast',
        description: 'EventBridge triggers frost-evaluator using historical frost-night fixture.',
        patch: { status: 'PENDING_VOICE', familyEscalated: false },
      },
      {
        title: 'Frost Risk Detected',
        description: 'minTempC: 1.5°C evaluated as HIGH risk with MEDIUM confidence.',
        patch: { status: 'PENDING_VOICE', familyEscalated: false },
      },
      {
        title: 'Hindi Voice Advisory Generated',
        description: 'voice-nudge-worker synthesizes Hindi audio via Amazon Polly.',
        patch: { status: 'ALERT_SENT', familyEscalated: false },
      },
      {
        title: 'Farmer Does Not Confirm',
        description: 'Confirmation window (45–60 min) elapses with no tap.',
        patch: { status: 'PENDING_CONFIRMATION', familyEscalated: false },
      },
      {
        title: 'Escalation Is Triggered',
        description: 'EventBridge escalation clock invokes action-handler.',
        patch: { status: 'FAMILY_ESCALATED', familyEscalated: true },
      },
      {
        title: 'Family Escalation Status Appears',
        description: 'Family escalation card highlights overdue advisory.',
        patch: { status: 'FAMILY_ESCALATED', familyEscalated: true },
      },
    ],
  },
};

export default function ReplayDrawer({ open, onClose, onApplyState, onResetLive }) {
  const [scenarioKey, setScenarioKey] = useState('A');
  const [activeStep, setActiveStep] = useState(0);

  if (!open) return null;

  const scenario = SCENARIOS[scenarioKey];
  const isLastStep = activeStep >= scenario.steps.length - 1;

  const handleSelectScenario = (key) => {
    setScenarioKey(key);
    setActiveStep(0);
    onApplyState(SCENARIOS[key].steps[0].patch);
  };

  const handleNext = () => {
    if (isLastStep) return;
    const nextIdx = activeStep + 1;
    setActiveStep(nextIdx);
    onApplyState(scenario.steps[nextIdx].patch);
  };

  const handleReset = () => {
    setActiveStep(0);
    onResetLive();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Replay Past Frost Night Demo Mode"
    >
      <div className="animate-slide-up flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Replay Past Frost Night
              </h2>
              <p className="text-[11px] font-medium text-slate-500">
                Simulated Demo Mode — no real backend events modified
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close replay drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {Object.values(SCENARIOS).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScenario(item.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  scenarioKey === item.id
                    ? 'border-sky-600 bg-sky-50 ring-1 ring-sky-600'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-extrabold text-slate-900">{item.name}</p>
                <p className="mt-1 text-[11px] text-slate-600">{item.shortDesc}</p>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <Timeline steps={scenario.steps} activeStepIndex={activeStep} />
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={isLastStep}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            <span>{isLastStep ? 'Scenario Complete' : 'Next Step'}</span>
            {!isLastStep && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
