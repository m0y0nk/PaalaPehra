export const CROP_MAP = {
    potato: {
      en: 'Potato',
      hi: 'आलू',
      label: 'आलू / Potato',
    },
    mustard: {
      en: 'Mustard',
      hi: 'सरसों',
      label: 'सरसों / Mustard',
    },
    wheat: {
      en: 'Wheat',
      hi: 'गेहूं',
      label: 'गेहूं / Wheat',
    },
    peas: {
      en: 'Peas',
      hi: 'मटर',
      label: 'मटर / Peas',
    },
    other: {
      en: 'Other Crop',
      hi: 'अन्य फसल',
      label: 'अन्य फसल / Other Crop',
    },
  };
  
  export function getCropDisplay(crop) {
    if (!crop) return { en: 'Unknown Crop', hi: 'अज्ञात फसल', label: 'अज्ञात फसल / Unknown Crop' };
    const key = String(crop).toLowerCase().trim();
    return CROP_MAP[key] || { en: crop, hi: crop, label: crop };
  }
  
  export function getFrostRiskMeta(risk) {
    const normalized = String(risk || 'UNKNOWN').toUpperCase();
    switch (normalized) {
      case 'HIGH':
        return {
          level: 'HIGH',
          labelEn: 'HIGH RISK',
          labelHi: 'उच्च खतरा',
          badgeClass: 'bg-red-50 text-red-800 border-red-300',
          dotClass: 'bg-red-600',
          borderClass: 'border-l-red-600',
        };
      case 'MEDIUM':
        return {
          level: 'MEDIUM',
          labelEn: 'MEDIUM RISK',
          labelHi: 'मध्यम खतरा',
          badgeClass: 'bg-amber-50 text-amber-800 border-amber-300',
          dotClass: 'bg-amber-500',
          borderClass: 'border-l-amber-500',
        };
      case 'LOW':
        return {
          level: 'LOW',
          labelEn: 'LOW RISK',
          labelHi: 'कम खतरा',
          badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
          dotClass: 'bg-emerald-600',
          borderClass: 'border-l-emerald-600',
        };
      default:
        return {
          level: 'UNKNOWN',
          labelEn: 'RISK UNKNOWN',
          labelHi: 'स्थिति अज्ञात',
          badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
          dotClass: 'bg-slate-500',
          borderClass: 'border-l-slate-400',
        };
    }
  }
  
  export function getConfidenceMeta(confidence) {
    const normalized = String(confidence || 'UNKNOWN').toUpperCase();
    switch (normalized) {
      case 'HIGH':
        return {
          level: 'HIGH',
          label: 'HIGH / उच्च विश्वास',
          badgeClass: 'bg-sky-50 text-sky-900 border-sky-300',
        };
      case 'MEDIUM':
        return {
          level: 'MEDIUM',
          label: 'MEDIUM / मध्यम विश्वास',
          badgeClass: 'bg-amber-50 text-amber-900 border-amber-300',
        };
      case 'LOW':
        return {
          level: 'LOW',
          label: 'LOW / कम विश्वास',
          badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
        };
      default:
        return {
          level: 'UNKNOWN',
          label: 'Not Available / उपलब्ध नहीं',
          badgeClass: 'bg-slate-100 text-slate-600 border-slate-300',
        };
    }
  }
  
  export function getStatusMeta(status) {
    const normalized = String(status || 'UNKNOWN').toUpperCase();
    switch (normalized) {
      case 'PENDING_CONFIRMATION':
        return {
          labelHi: 'पुष्टि लंबित',
          labelEn: 'Pending Confirmation',
          className: 'bg-amber-50 text-amber-800 border-amber-200',
        };
      case 'ALERT_SENT':
        return {
          labelHi: 'चेतावनी भेजी गई',
          labelEn: 'Alert Sent',
          className: 'bg-sky-50 text-sky-800 border-sky-200',
        };
      case 'CONFIRMED':
        return {
          labelHi: 'पुष्टि हो गई',
          labelEn: 'Confirmed',
          className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        };
      case 'FAMILY_ESCALATED':
        return {
          labelHi: 'परिवार को सूचित',
          labelEn: 'Family Escalated',
          className: 'bg-red-50 text-red-800 border-red-200',
        };
      case 'PENDING_VOICE':
        return {
          labelHi: 'आवाज़ तैयार हो रही है',
          labelEn: 'Preparing Voice Advisory',
          className: 'bg-slate-100 text-slate-700 border-slate-200',
        };
      default:
        return {
          labelHi: 'प्रक्रिया में',
          labelEn: status || 'Unknown Status',
          className: 'bg-slate-100 text-slate-700 border-slate-200',
        };
    }
  }
  
  export function formatAdvisoryDate(date = new Date()) {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(date);
    } catch {
      return 'Dec 2026';
    }
  }
  