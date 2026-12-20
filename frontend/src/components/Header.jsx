import { Sprout, PlayCircle } from 'lucide-react';
import { IS_MOCK_MODE } from '../services/api';

export default function Header({ onOpenReplay, lang, onToggleLang }) {
  const isHi = lang === 'hi';

  return (
    <header className="sticky top-0 z-30 border-b border-[#e8e8df] bg-[#faf9f5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-3.5">
        <a href="#/" className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#173f2a] text-white shadow-sm">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate text-base font-extrabold leading-tight tracking-tight text-[#173f2a]">
                {isHi ? 'पाला पहरा' : 'Paala Pehra'}
              </h1>
              {IS_MOCK_MODE && (
                <span className="shrink-0 rounded-full border border-[#dfe5dc] bg-[#edf3e9] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#38734c]">
                  {isHi ? 'डेमो' : 'Demo'}
                </span>
              )}
            </div>
            <p className="truncate text-[11px] font-medium text-[#819083]">
              {isHi
                ? 'समय पर चेतावनी, फसल की सुरक्षा।'
                : 'Timely alerts, safer crops.'}
            </p>
          </div>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          {/* हिंदी | EN Toggle */}
          <div
            className="inline-flex rounded-full border border-[#dfe5dc] bg-white p-0.5"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                isHi
                  ? 'bg-[#173f2a] text-white shadow-sm'
                  : 'text-[#526458] hover:text-[#173f2a]'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                !isHi
                  ? 'bg-[#173f2a] text-white shadow-sm'
                  : 'text-[#526458] hover:text-[#173f2a]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenReplay}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dfe5dc] bg-[#edf3e9] px-3.5 py-1.5 text-xs font-bold text-[#173f2a] transition hover:bg-[#e1ecda] active:scale-95"
            title="Replay Past Frost Night (Demo)"
          >
            <PlayCircle className="h-4 w-4 text-[#38734c]" aria-hidden="true" />
            <span className="hidden sm:inline">{isHi ? 'रीप्ले' : 'Replay'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
