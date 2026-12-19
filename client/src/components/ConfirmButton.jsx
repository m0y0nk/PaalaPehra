import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

export default function ConfirmButton({
  status,
  confirming,
  confirmError,
  onConfirm,
  lang = 'hi',
}) {
  const isHi = lang === 'hi';
  const isConfirmed = String(status || '').toUpperCase() === 'CONFIRMED';

  return (
    <section aria-label={isHi ? 'पुष्टि बटन' : 'Confirmation action'}>
      <button
        type="button"
        onClick={onConfirm}
        disabled={isConfirmed || confirming}
        className={`flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-extrabold shadow-sm transition active:scale-[0.99] ${
          isConfirmed
            ? 'cursor-default border-2 border-emerald-600 bg-emerald-50 text-emerald-800'
            : 'bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-70'
        }`}
      >
        {confirming ? (
          <>
            <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
            <span>{isHi ? 'पुष्टि हो रही है...' : 'Confirming...'}</span>
          </>
        ) : isConfirmed ? (
          <>
            <CheckCircle2 className="h-6 w-6 text-emerald-700" aria-hidden="true" />
            <span>{isHi ? 'पुष्टि हो गई' : 'Confirmed'}</span>
          </>
        ) : (
          <>
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            <span>{isHi ? 'हो गया' : 'Done'}</span>
          </>
        )}
      </button>

      {isConfirmed && (
        <p className="mt-2 text-center text-sm font-semibold text-emerald-800">
          {isHi
            ? 'धन्यवाद! आपकी पुष्टि रिकॉर्ड हो गई है।'
            : 'Thank you! Your acknowledgement has been saved.'}
        </p>
      )}

      {confirmError && (
        <div
          className="mt-2.5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-800"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{confirmError}</span>
        </div>
      )}
    </section>
  );
}
