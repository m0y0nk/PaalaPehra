import mockAlert from '../data/mockAlert.json';

const STORAGE_PREFIX = 'paala_pehra_mock_';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getStorageKey(alertId) {
  return `${STORAGE_PREFIX}${alertId}`;
}

export async function mockGetAlert() {
  await delay(500);
  const savedRaw = localStorage.getItem(getStorageKey(mockAlert.alertId));
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      return { ...mockAlert, ...saved };
    } catch {
      return { ...mockAlert };
    }
  }
  return { ...mockAlert };
}

export async function mockConfirmAlert(alertId) {
  await delay(750);
  const updated = {
    ...mockAlert,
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
  const savedRaw = localStorage.getItem(getStorageKey(alertId));
  if (savedRaw) {
    try {
      const saved = JSON.parse(savedRaw);
      return {
        alertId,
        status: saved.status || mockAlert.status,
        familyEscalated: Boolean(saved.familyEscalated),
      };
    } catch {
      // fall through
    }
  }
  return {
    alertId,
    status: mockAlert.status,
    familyEscalated: mockAlert.familyEscalated,
  };
}

export function resetMockState(alertId = mockAlert.alertId) {
  localStorage.removeItem(getStorageKey(alertId));
}
