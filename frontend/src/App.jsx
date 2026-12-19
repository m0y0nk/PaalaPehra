import { useState } from 'react';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import Header from './components/Header';
import FieldDashboard from './components/FieldDashboard';
import ReplayDrawer from './components/ReplayDrawer';
import Footer from './components/Footer';
import { useAlert } from './hooks/useAlert';
import { resetMockState } from './services/mockService';

export default function App() {
  const {
    alert,
    setAlert,
    loading,
    error,
    confirming,
    confirmError,
    reload,
    confirmAlert,
  } = useAlert();
  const [replayOpen, setReplayOpen] = useState(false);
  const [lang, setLang] = useState('hi');

  const handleApplyReplayState = (patch) => {
    setAlert((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const handleResetReplay = () => {
    resetMockState(alert?.alertId);
    reload();
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header
        onOpenReplay={() => setReplayOpen(true)}
        lang={lang}
        onToggleLang={setLang}
      />

      {loading ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-20 text-slate-600">
          <Loader2 className="h-8 w-8 animate-spin text-sky-700" aria-hidden="true" />
          <p className="text-sm font-semibold">
            {lang === 'hi' ? 'चेतावनी लोड हो रही है...' : 'Loading frost advisory...'}
          </p>
        </div>
      ) : error ? (
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-700">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">
            {lang === 'hi' ? 'चेतावनी लोड नहीं हो सकी' : 'Unable to load advisory'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{error}</p>
          <button
            type="button"
            onClick={reload}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}</span>
          </button>
        </div>
      ) : (
        <FieldDashboard
          alert={alert}
          lang={lang}
          confirming={confirming}
          confirmError={confirmError}
          onConfirm={confirmAlert}
        />
      )}

      <Footer />

      <ReplayDrawer
        open={replayOpen}
        onClose={() => setReplayOpen(false)}
        onApplyState={handleApplyReplayState}
        onResetLive={handleResetReplay}
      />
    </div>
  );
}
