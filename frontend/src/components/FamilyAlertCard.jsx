import { Users, ShieldCheck, BellRing } from 'lucide-react';

export default function FamilyAlertCard({ familyEscalated, lang = 'hi' }) {
  const isHi = lang === 'hi';

  if (familyEscalated) {
    return (
      <section
        className="rounded-2xl border border-red-300 bg-red-50 p-4 shadow-sm"
        aria-label={isHi ? 'परिवार को सूचना' : 'Family escalation triggered'}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
            <BellRing className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-red-900">
              {isHi ? 'परिवार को सूचना भेजी गई है' : 'Family Escalation Triggered'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-red-800">
              {isHi
                ? 'किसान ने निर्धारित समय में पुष्टि नहीं की है। परिवार के सदस्य को सूचना देने की स्थिति सक्रिय है।'
                : 'The farmer has not confirmed within the time window. Escalation status is active for family follow-up.'}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      aria-label={isHi ? 'परिवार सुरक्षा स्थिति' : 'Family escalation status'}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          <Users className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold text-slate-900">
              {isHi ? 'परिवार सुरक्षा स्थिति' : 'Family Escalation Status'}
            </h3>
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {isHi
              ? 'अभी परिवार को कोई सूचना नहीं भेजी गई है। स्थिति सामान्य है।'
              : 'No family escalation has occurred. Status is normal / pending confirmation window.'}
          </p>
        </div>
      </div>
    </section>
  );
}
