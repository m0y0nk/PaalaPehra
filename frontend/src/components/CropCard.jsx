import {
    Sprout,
    MapPin,
    ThermometerSnowflake,
    CalendarDays,
    ShieldAlert,
    AlertTriangle,
    ShieldCheck,
  } from 'lucide-react';
  import { getCropDisplay, getStatusMeta } from '../utils/formatters';
  
  function getBannerMeta(risk, isHi) {
    const level = String(risk || 'UNKNOWN').toUpperCase();
    if (level === 'HIGH') {
      return {
        bg: 'bg-red-700 text-white',
        border: 'border-red-700',
        title: isHi ? 'आज रात पाले का बड़ा खतरा!' : 'HIGH FROST RISK TONIGHT!',
        Icon: ShieldAlert,
      };
    }
    if (level === 'MEDIUM') {
      return {
        bg: 'bg-amber-500 text-slate-950',
        border: 'border-amber-500',
        title: isHi ? 'आज रात हल्के पाले की संभावना' : 'MEDIUM FROST RISK TONIGHT',
        Icon: AlertTriangle,
      };
    }
    if (level === 'LOW') {
      return {
        bg: 'bg-emerald-700 text-white',
        border: 'border-emerald-700',
        title: isHi ? 'आज रात पाले का खतरा कम है' : 'LOW FROST RISK TONIGHT',
        Icon: ShieldCheck,
      };
    }
    return {
      bg: 'bg-slate-700 text-white',
      border: 'border-slate-700',
      title: isHi ? 'मौसम स्थिति की जांच जारी है' : 'RISK STATUS UNKNOWN',
      Icon: AlertTriangle,
    };
  }
  
  function formatLocalizedDate(isHi) {
    try {
      return new Intl.DateTimeFormat(isHi ? 'hi-IN' : 'en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return isHi ? 'दिसंबर 2026' : 'Dec 2026';
    }
  }
  
  export default function CropCard({ alert, lang = 'hi' }) {
    const isHi = lang === 'hi';
    const crop = getCropDisplay(alert.crop);
    const banner = getBannerMeta(alert.frostRisk, isHi);
    const statusMeta = getStatusMeta(alert.status);
    const advisoryDate = formatLocalizedDate(isHi);
    const BannerIcon = banner.Icon;
  
    const locationText =
      isHi && alert.locationLabel === 'Selected field / agro-zone'
        ? 'चुना गया खेत / कृषि क्षेत्र'
        : alert.locationLabel;
  
    return (
      <section
        className={`overflow-hidden rounded-2xl border-2 ${banner.border} bg-white shadow-sm`}
        aria-label={isHi ? 'खेत के पाले की जानकारी' : 'Field frost summary'}
      >
        {/* Sunlight-friendly solid risk banner */}
        <div className={`flex items-center justify-between gap-2 px-4 py-3 ${banner.bg}`}>
          <div className="flex items-center gap-2">
            <BannerIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="text-base font-extrabold leading-tight">
              {banner.title}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-slate-900">
            {isHi ? statusMeta.labelHi : statusMeta.labelEn}
          </span>
        </div>
  
        {/* Main crop & temperature row */}
        <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-slate-900">
              <Sprout className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold leading-tight">
                {isHi ? crop.hi : crop.en}
              </h2>
            </div>
  
            <div className="mt-2.5 flex flex-col gap-1 text-xs font-semibold text-slate-600 sm:flex-row sm:items-center sm:gap-4">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span className="truncate">{locationText}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{advisoryDate}</span>
              </span>
            </div>
          </div>
  
          <div className="shrink-0 rounded-xl border-2 border-sky-300 bg-sky-50 px-3.5 py-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-sky-900">
              <ThermometerSnowflake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isHi ? 'न्यूनतम तापमान' : 'Min Temp'}</span>
            </div>
            <div className="mt-0.5 text-3xl font-extrabold tracking-tight text-slate-900">
              {alert.minTempC !== null ? `${alert.minTempC}°C` : '—'}
            </div>
          </div>
        </div>
      </section>
    );
  }
  