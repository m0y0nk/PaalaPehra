import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, Loader2, AlertCircle } from 'lucide-react';

export default function AudioPlayer({ audioUrl, adviceHindi = '', lang = 'hi' }) {
  const isHi = lang === 'hi';
  const audioRef = useRef(null);
  const usingSpeechRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const hasValidUrl =
    typeof audioUrl === 'string' && audioUrl.trim().length > 0 && /^https?:\/\//i.test(audioUrl);
  const canSpeakFallback =
    typeof window !== 'undefined' && 'speechSynthesis' in window && Boolean(adviceHindi);

  const stopAll = () => {
    usingSpeechRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    stopAll();
    setIsLoading(false);
    setHasError(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  }, [audioUrl, adviceHindi]);

  const speakFallback = () => {
    if (!canSpeakFallback) return;
    stopAll();
    usingSpeechRef.current = true;
    const utterance = new SpeechSynthesisUtterance(adviceHindi);
    utterance.lang = 'hi-IN';
    utterance.rate = 0.95;
    utterance.onend = () => {
      usingSpeechRef.current = false;
      setIsPlaying(false);
    };
    utterance.onerror = (event) => {
      usingSpeechRef.current = false;
      setIsPlaying(false);
      if (event?.error !== 'canceled' && event?.error !== 'interrupted') {
        setHasError(true);
      }
    };
    setHasError(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlay = async () => {
    const speechActive =
      typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking;
    const audioActive = audioRef.current && !audioRef.current.paused;

    if (isPlaying || speechActive || audioActive) {
      stopAll();
      return;
    }

    if (!hasValidUrl) {
      speakFallback();
      return;
    }
    if (!audioRef.current) return;

    setHasError(false);
    setIsLoading(true);
    try {
      usingSpeechRef.current = false;
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      if (canSpeakFallback) {
        speakFallback();
      } else {
        setHasError(true);
        setIsPlaying(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReplay = async () => {
    stopAll();
    if (!hasValidUrl) {
      speakFallback();
      return;
    }
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setHasError(false);
    setIsLoading(true);
    try {
      usingSpeechRef.current = false;
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      if (canSpeakFallback) {
        speakFallback();
      } else {
        setHasError(true);
        setIsPlaying(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasValidUrl && !canSpeakFallback) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <AlertCircle className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
        <div>
          <p className="font-bold text-slate-800">
            {isHi ? 'ऑडियो उपलब्ध नहीं है' : 'Voice advisory unavailable'}
          </p>
          <p className="text-xs text-slate-500">
            {isHi ? 'कृपया नीचे लिखी सलाह पढ़ें।' : 'Please read the advisory text below.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#dfe5dc] bg-[#edf3e9]/60 p-3">
      {hasValidUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsLoading(false);
            setIsPlaying(false);
            setHasError(true);
          }}
        />
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={isLoading}
          className={`inline-flex h-14 min-w-[160px] flex-1 items-center justify-center gap-3 rounded-full px-5 text-base font-extrabold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-60 ${
            isPlaying
              ? 'bg-[#28583b] hover:bg-[#1f462e]'
              : 'bg-[#173f2a] hover:bg-[#23553b]'
          }`}
          aria-label={isPlaying ? 'Pause advisory' : 'Play advisory'}
        >
          {isLoading ? (
            <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
          ) : isPlaying ? (
            <Pause className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Play className="h-6 w-6 fill-current" aria-hidden="true" />
          )}
          <span>
            {isLoading
              ? isHi
                ? 'लोड हो रहा...'
                : 'Loading...'
              : isPlaying
              ? isHi
                ? 'रोकें'
                : 'Pause'
              : isHi
              ? 'आवाज़ सुनें'
              : 'Play Audio'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#dfe5dc] bg-white text-[#173f2a] transition hover:bg-[#edf3e9] active:scale-95"
          aria-label={isHi ? 'फिर से सुनें' : 'Replay audio'}
          title={isHi ? 'फिर से सुनें' : 'Replay'}
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-between px-1 text-xs font-semibold text-[#526458]">
        <span className="inline-flex items-center gap-1.5">
          <Volume2 className="h-4 w-4 text-[#38734c]" aria-hidden="true" />
          {isPlaying
            ? isHi
              ? 'चल रहा है...'
              : 'Playing...'
            : isHi
            ? 'हिंदी आवाज़ (Amazon Polly)'
            : 'Hindi Voice Note (Amazon Polly)'}
        </span>
        {hasError && (
          <span className="font-bold text-red-700">
            {isHi ? 'ऑडियो नहीं चला — नीचे पढ़ें' : 'Audio unavailable — read text below'}
          </span>
        )}
      </div>
    </div>
  );
}
