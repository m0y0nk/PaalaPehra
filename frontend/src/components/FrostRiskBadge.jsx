import { AlertTriangle, ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';
import { getFrostRiskMeta } from '../utils/formatters';

export default function FrostRiskBadge({ risk }) {
  const meta = getFrostRiskMeta(risk);

  const Icon =
    meta.level === 'HIGH'
      ? ShieldAlert
      : meta.level === 'MEDIUM'
      ? AlertTriangle
      : meta.level === 'LOW'
      ? ShieldCheck
      : HelpCircle;

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${meta.badgeClass}`}
      role="status"
      aria-label={`Frost risk level: ${meta.labelEn}`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{meta.labelHi}</span>
      <span className="opacity-50">|</span>
      <span className="tracking-wide">{meta.labelEn}</span>
    </div>
  );
}
