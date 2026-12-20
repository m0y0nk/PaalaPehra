import { Info, Gauge } from 'lucide-react';
import { getConfidenceMeta } from '../utils/formatters';

export default function ConfidenceCard({ confidence, confidenceNote, lang = 'hi' }) {
  const isHi = lang === 'hi';
  const meta = getConfidenceMeta(confidence);

  const labelMap = {
    HIGH: isHi ? 'उच्च विश्वास' : 'HIGH',
    MEDIUM: isHi ? 'मध्यम विश्वास' : 'MEDIUM',
    LOW: isHi ? 'कम विश्वास' : 'LOW',
    UNKNOWN: isHi ? 'उपलब्ध नहीं' : 'Not Available',
  };

  const noteText =
    isHi &&
    confidenceNote ===
      'Clear night forecast; local field shelter & micro-slope not measured'
      ? 'साफ रात का पूर्वानुमान; खेत की स्थानीय आड़ और ढलान मापे नहीं गए हैं।'
      : confidenceNote;

  return (
    <section
      className="rounded-2xl border border-[#dfe5dc] bg-white p-4 shadow-sm"
      aria-label={isHi ? 'अनुमान का विश्वास' : 'Forecast confidence'}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-bold text-[#173f2a]">
          <Gauge className="h-4 w-4 text-[#38734c]" aria-hidden="true" />
          <span>{isHi ? 'अनुमान का विश्वास' : 'Forecast Confidence'}</span>
        </div>
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.badgeClass}`}
        >
          {labelMap[meta.level] || labelMap.UNKNOWN}
        </span>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-[#526458]">
        {noteText}
      </p>

      <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#dfe5dc] bg-[#edf3e9]/70 px-3 py-2 text-xs font-medium text-[#344d3a]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38734c]" aria-hidden="true" />
        <span>
          {isHi
            ? 'यह मौसम पूर्वानुमान से लगाया गया अनुमान है—खेत में लगा कोई सेंसर नहीं।'
            : 'Estimated from forecast data—not an in-field sensor.'}
        </span>
      </div>
    </section>
  );
}
