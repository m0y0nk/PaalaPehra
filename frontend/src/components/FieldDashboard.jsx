import CropCard from './CropCard';
import ConfidenceCard from './ConfidenceCard';
import AdvisoryCard from './AdvisoryCard';
import ConfirmButton from './ConfirmButton';
import FamilyAlertCard from './FamilyAlertCard';

export default function FieldDashboard({
  alert,
  lang,
  confirming,
  confirmError,
  onConfirm,
}) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-4 py-5">
      <CropCard alert={alert} lang={lang} />
      <AdvisoryCard adviceHindi={alert.adviceHindi} audioUrl={alert.audioUrl} lang={lang} />
      <ConfirmButton
        status={alert.status}
        confirming={confirming}
        confirmError={confirmError}
        onConfirm={onConfirm}
        lang={lang}
      />
      <FamilyAlertCard familyEscalated={alert.familyEscalated} lang={lang} />
      <ConfidenceCard
        confidence={alert.confidence}
        confidenceNote={alert.confidenceNote}
        lang={lang}
      />
    </main>
  );
}
