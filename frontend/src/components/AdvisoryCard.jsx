import { MessageSquareText } from 'lucide-react';
import AudioPlayer from './AudioPlayer';

const HINDI_TO_EN_CROP = {
  'आलू': 'potato',
  'सरसों': 'mustard',
  'गेहूं': 'wheat',
  'गेहूँ': 'wheat',
  'मटर': 'peas',
  'फसल': 'crop',
};

function getLocalizedAdvice(adviceHindi, isHi) {
  if (isHi || !adviceHindi) return adviceHindi;

  const text = adviceHindi.trim();
  const matchedEntry = Object.entries(HINDI_TO_EN_CROP).find(([hi]) => text.includes(hi));
  const cropEn = matchedEntry ? matchedEntry[1] : 'crop';

  if (text.includes('हल्की सिंचाई करें')) {
    return `Frost is likely tonight. Please apply light irrigation to your ${cropEn} crop this evening and tap Done to confirm.`;
  }
  if (text.includes('हल्के पाले का खतरा')) {
    return `Mild frost risk is possible tonight. Please monitor your ${cropEn} crop and tap Done to confirm.`;
  }
  if (text.includes('पाले का खतरा कम है')) {
    return `Frost risk is low for your ${cropEn} crop tonight. Continue normal care and tap Done to confirm.`;
  }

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

      <AudioPlayer
        audioUrl={audioUrl}
        adviceHindi={adviceHindi}
        adviceEnglish={displayAdvice}
        lang={lang}
      />

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
          {displayAdvice}
        </p>
      </div>
    </section>
  );
}
