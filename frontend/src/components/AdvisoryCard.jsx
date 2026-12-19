import { MessageSquareText } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

function getLocalizedAdvice(adviceHindi, isHi) {
  if (isHi || !adviceHindi) return adviceHindi;

  const text = adviceHindi.trim();

  if (
    text ===
    'आज रात पाले की संभावना है। आलू की फसल में हल्की सिंचाई करें और पुष्टि के लिए हो गया दबाएं।'
  ) {
    return 'Frost is likely tonight. Please apply light irrigation to your potato crop this evening and tap Done to confirm.';
  }

  if (
    text ===
    'आज रात पाले की संभावना है। सरसों की फसल में हल्की सिंचाई करें और पुष्टि के लिए हो गया दबाएं।'
  ) {
    return 'Frost is likely tonight. Please apply light irrigation to your mustard crop this evening and tap Done to confirm.';
  }

  // Fallback if backend sends a custom dynamic Hindi message
  return adviceHindi;
}

export default function AdvisoryCard({ adviceHindi, audioUrl, lang = 'hi' }) {
  const isHi = lang === 'hi';
  const displayAdvice = getLocalizedAdvice(adviceHindi, isHi);

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
      aria-label={isHi ? 'हिंदी सलाह' : 'Voice advisory'}
    >
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
        <MessageSquareText className="h-4 w-4 text-sky-700" aria-hidden="true" />
        <span>{isHi ? 'हिंदी सलाह' : 'Voice Advisory'}</span>
      </div>

      <AudioPlayer audioUrl={audioUrl} adviceHindi={adviceHindi} lang={lang} />

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
          {displayAdvice}
        </p>
      </div>
    </section>
  );
}
