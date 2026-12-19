import { Snowflake, PlayCircle } from 'lucide-react';
import { IS_MOCK_MODE } from '../services/api';

export default function Header({ onOpenReplay, lang, onToggleLang }) {
  const isHi = lang === 'hi';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-sky-300 shadow-sm">
            <Snowflake className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate text-base font-extrabold leading-tight tracking-tight text-slate-900">
                {isHi ? 'पाला पहरा' : 'Paala Pehra'}
              </h1>
              {IS_MOCK_MODE && (
                <span className="shrink-0 rounded-full border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-800">
                  {isHi ? 'डेमो' : 'Demo'}
                </span>
              )}
            </div>
            <p className="truncate text-[11px] font-medium text-slate-600">
              {isHi
                ? 'समय पर चेतावनी, फसल की सुरक्षा।'
                : 'Timely alerts, safer crops.'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* हिंदी | EN Toggle */}
          <div
            className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                isHi
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                !isHi
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenReplay}
            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-900 transition hover:bg-sky-100 active:scale-95"
            title="Replay Past Frost Night (Demo)"
          >
            <PlayCircle className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span className="hidden sm:inline">{isHi ? 'रीप्ले' : 'Replay'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
