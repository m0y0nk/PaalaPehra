import mockAlert from '../data/mockAlert.json';

const STORAGE_PREFIX = 'paala_pehra_mock_';

const CROP_HINDI = {
  potato: 'आलू',
  mustard: 'सरसों',
  wheat: 'गेहूं',
  peas: 'मटर',
  other: 'फसल',
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getStorageKey(alertId) {
  return `${STORAGE_PREFIX}${alertId}`;
}

function getFarmerOverrides() {
  try {
    const raw = localStorage.getItem('paalaPehraFarmer');
    if (!raw) return {};
    const farmer = JSON.parse(raw);
    const crop = (farmer.crop || mockAlert.crop).toLowerCase();
    const cropHi = CROP_HINDI[crop] || 'फसल';
    const plotId = farmer.plotId || 'plot-01';
    return {
      alertId: `${plotId}#replay-frost-night`,
      crop,
      lat: farmer.lat,
      lon: farmer.lon,
      locationLabel: farmer.locationLabel || mockAlert.locationLabel,
      adviceHindi: `आज रात पाले की संभावना है। ${cropHi} की फसल में हल्की सिंचाई करें और पुष्टि के लिए डन दबाएं।`,
    };
  } catch {
    return {};
  }
}

function buildHindiAdvice(crop, frostRisk) {
  const cropHi = CROP_HINDI[crop] || 'फसल';
  if (frostRisk === 'HIGH') {
    return `आज रात पाले की संभावना है। ${cropHi} की फसल में हल्की सिंचाई करें और पुष्टि के लिए डन दबाएं।`;
  }
  if (frostRisk === 'MEDIUM') {
    return `आज रात हल्के पाले का खतरा हो सकता है। ${cropHi} की फसल पर नजर रखें और पुष्टि के लिए डन दबाएं।`;
  }
  return `आज रात ${cropHi} की फसल के लिए पाले का खतरा कम है। सामान्य देखभाल जारी रखें और पुष्टि के लिए डन दबाएं।`;
}

export async function mockGetLiveAlert({
  plotId = 'plot-01',
  crop = 'potato',
  locationLabel,
  lat = 27.8974,
  lon = 78.088,
} = {}) {
  const normalizedCrop = (crop || 'potato').toLowerCase();
  const today = new Date().toISOString().slice(0, 10);
  const alertId = `${plotId}#${today}`;

  let minTempC = 11.4;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m&timezone=Asia%2FKolkata&forecast_days=2`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const temps = (data.hourly?.temperature_2m || []).filter((t) => typeof t === 'number');
      if (temps.length > 0) {
        minTempC = Math.round(Math.min(...temps.slice(0, 24)) * 10) / 10;
      }
    }
  } catch {
    // Fallback to mild default if offline
  }

  const frostRisk = minTempC <= 2.5 ? 'HIGH' : minTempC <= 5.5 ? 'MEDIUM' : 'LOW';
  const confidence = minTempC <= 0 || minTempC > 9 ? 'HIGH' : 'MEDIUM';
  const base = {
    alertId,
    crop: normalizedCrop,
    locationLabel: locationLabel || 'Selected field / agro-zone',
    minTempC,
    frostRisk,
    confidence,
    confidenceNote:
      'Live Open-Meteo overnight forecast. Estimated from forecast data—not an in-field sensor.',
    adviceHindi: buildHindiAdvice(normalizedCrop, frostRisk),
    status: 'ALERT_SENT',
    familyEscalated: false,
    audioUrl: '',
  };

  const savedRaw = localStorage.getItem(getStorageKey(alertId));
  if (savedRaw) {
    try {
      return { ...base, ...JSON.parse(savedRaw) };
    } catch {
      return base;
    }
  }
  return base;
}

export async function mockGetAlert() {
  await delay(300);
  const base = { ...mockAlert, ...getFarmerOverrides() };
  const savedRaw = localStorage.getItem(getStorageKey(base.alertId));
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      return { ...base, ...saved };
    } catch {
      return base;
    }
  }
  return base;
}

export async function mockConfirmAlert(alertId) {
  await delay(400);
  const base = { ...mockAlert, ...getFarmerOverrides() };
  const updated = {
    ...base,
    alertId,
    status: 'CONFIRMED',
    familyEscalated: false,
  };
  localStorage.setItem(
    getStorageKey(alertId),
    JSON.stringify({ status: 'CONFIRMED', familyEscalated: false })
  );
  return updated;
}

export async function mockGetEscalationStatus(alertId) {
  await delay(300);
  const base = { ...mockAlert, ...getFarmerOverrides() };
  const savedRaw = localStorage.getItem(getStorageKey(alertId));
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      return {
        alertId,
        status: saved.status || base.status,
        familyEscalated: Boolean(saved.familyEscalated),
      };
    } catch {
      // fall through
    }
  }
  return {
    alertId,
    status: base.status,
    familyEscalated: base.familyEscalated,
  };
}

export function resetMockState(alertId = mockAlert.alertId) {
  localStorage.removeItem(getStorageKey(alertId));
}
