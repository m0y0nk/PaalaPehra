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
      locationLabel: farmer.locationLabel || mockAlert.locationLabel,
      adviceHindi: `आज रात पाले की संभावना है। ${cropHi} की फसल में हल्की सिंचाई करें और पुष्टि के लिए डन दबाएं।`,
    };
  } catch {
    return {};
  }
}

export async function mockGetAlert() {
  await delay(500);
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
  await delay(750);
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
  await delay(400);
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
