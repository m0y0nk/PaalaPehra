import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, Loader2, AlertCircle } from 'lucide-react';

export default function AudioPlayer({
  audioUrl,
  adviceHindi = '',
  adviceEnglish = '',
  lang = 'hi',
}) {
  const isHi = lang === 'hi';
  const audioRef = useRef(null);
  const usingSpeechRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const hasValidUrl =
    isHi &&
    typeof audioUrl === 'string' &&
    audioUrl.trim().length > 0 &&
    /^https?:\/\//i.test(audioUrl);
  const speechText = isHi ? adviceHindi : adviceEnglish || adviceHindi;
  const canSpeakFallback =
    typeof window !== 'undefined' && 'speechSynthesis' in window && Boolean(speechText);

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
  }, [audioUrl, adviceHindi, adviceEnglish, lang]);

  const speakFallback = () => {
    if (!canSpeakFallback) return;
    stopAll();
    usingSpeechRef.current = true;
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = isHi ? 'hi-IN' : 'en-IN';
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
    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3">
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
          className={`inline-flex h-16 min-w-[160px] flex-1 items-center justify-center gap-3 rounded-xl px-5 text-lg font-extrabold text-white shadow-md transition active:scale-[0.98] disabled:opacity-60 ${
            isPlaying
              ? 'bg-slate-900 hover:bg-slate-800'
              : 'bg-blue-700 hover:bg-blue-800'
          }`}
          aria-label={isPlaying ? 'Pause advisory' : 'Play advisory'}
        >
          {isLoading ? (
            <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
          ) : isPlaying ? (
            <Pause className="h-7 w-7" aria-hidden="true" />
          ) : (
            <Play className="h-7 w-7 fill-current" aria-hidden="true" />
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
          className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-blue-200 bg-white text-blue-800 transition hover:bg-blue-50 active:scale-95"
          aria-label={isHi ? 'फिर से सुनें' : 'Replay audio'}
          title={isHi ? 'फिर से सुनें' : 'Replay'}
        >
          <RotateCcw className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-between px-1 text-xs font-semibold text-slate-700">
        <span className="inline-flex items-center gap-1.5">
          <Volume2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
          {isPlaying
            ? isHi
              ? 'चल रहा है...'
              : 'Playing...'
            : isHi
            ? 'हिंदी आवाज़ (Amazon Polly)'
            : 'English Voice Note'}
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
