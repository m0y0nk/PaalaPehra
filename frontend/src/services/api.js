import {
    mockGetAlert,
    mockGetLiveAlert,
    mockConfirmAlert,
    mockGetEscalationStatus,
  } from './mockService';
  
  const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
  const TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS || 8000);
  
  const ENDPOINTS = {
    getAlert: import.meta.env.VITE_ENDPOINT_GET_ALERT || '/alert',
    confirmAlert: import.meta.env.VITE_ENDPOINT_CONFIRM_ALERT || '/alerts/{alertId}/confirm',
    escalation: import.meta.env.VITE_ENDPOINT_ESCALATION || '/alerts/{alertId}/status',
  };
  
  export const IS_MOCK_MODE = BASE_URL.length === 0;
  
  function validateAlertPayload(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid advisory payload received from server.');
    }
    if (!data.alertId) {
      throw new Error('Advisory payload is missing required alertId field.');
    }
    return {
      alertId: String(data.alertId),
      crop: data.crop || 'potato',
      locationLabel: data.locationLabel || 'Selected field / agro-zone',
      minTempC: typeof data.minTempC === 'number' ? data.minTempC : null,
      frostRisk: data.frostRisk || 'UNKNOWN',
      confidence: data.confidence || 'UNKNOWN',
      confidenceNote:
        data.confidenceNote ||
        'Estimated from forecast data; local field conditions not measured.',
      adviceHindi:
        data.adviceHindi ||
        'कृपया आज रात अपनी फसल का ध्यान रखें और मौसम चेतावनी की जांच करें।',
      status: data.status || 'UNKNOWN',
      familyEscalated: Boolean(data.familyEscalated),
      audioUrl: data.audioUrl || null,
    };
  }
  
  async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
        },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  
  export async function getAlert(alertId = 'plot-01#replay-frost-night') {
    if (IS_MOCK_MODE) {
      const data = await mockGetAlert();
      return validateAlertPayload(data);
    }
    const sep = ENDPOINTS.getAlert.includes('?') ? '&' : '?';
    const url = `${BASE_URL}${ENDPOINTS.getAlert}${sep}alertId=${encodeURIComponent(alertId)}`;
    const data = await fetchWithTimeout(url, { method: 'GET' });
    return validateAlertPayload(data);
  }
  
  export async function confirmAlert(alertId) {
    if (!alertId) throw new Error('alertId is required to confirm advisory.');
    if (IS_MOCK_MODE) {
      const data = await mockConfirmAlert(alertId);
      return validateAlertPayload(data);
    }
    const path = ENDPOINTS.confirmAlert.replace('{alertId}', encodeURIComponent(alertId));
    const url = `${BASE_URL}${path}`;
    const data = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify({ alertId, action: 'CONFIRM' }),
    });
    return validateAlertPayload(data);
  }
  
  export async function getEscalationStatus(alertId) {
    if (!alertId) throw new Error('alertId is required to check escalation.');
    if (IS_MOCK_MODE) {
      return mockGetEscalationStatus(alertId);
    }
    const path = ENDPOINTS.escalation.replace('{alertId}', encodeURIComponent(alertId));
    const url = `${BASE_URL}${path}`;
    return fetchWithTimeout(url, { method: 'GET' });
  }

  export async function triggerReplay({
    plotId = 'plot-01',
    crop = 'potato',
    replay = true,
    locationLabel,
    lat,
    lon,
  } = {}) {
    if (IS_MOCK_MODE) {
      if (!replay) {
        const liveData = await mockGetLiveAlert({ plotId, crop, locationLabel, lat, lon });
        return validateAlertPayload(liveData);
      }
      const data = await mockGetAlert();
      return validateAlertPayload({
        ...data,
        alertId: `${plotId}#replay-frost-night`,
        crop,
        ...(locationLabel ? { locationLabel } : {}),
        status: 'ALERT_SENT',
        familyEscalated: false,
      });
    }
    const url = `${BASE_URL}/replay`;
    const data = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify({
        plotId,
        crop,
        replay,
        ...(locationLabel ? { locationLabel } : {}),
        ...(typeof lat === 'number' ? { lat } : {}),
        ...(typeof lon === 'number' ? { lon } : {}),
      }),
    });
    return validateAlertPayload(data);
  }

  export async function triggerEscalation(alertId) {
    if (!alertId) throw new Error('alertId is required to trigger escalation.');
    if (IS_MOCK_MODE) {
      const data = await mockGetAlert();
      return validateAlertPayload({
        ...data,
        alertId,
        status: 'FAMILY_ESCALATED',
        familyEscalated: true,
      });
    }
    const url = `${BASE_URL}/action`;
    const data = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify({ action: 'CHECK_ESCALATION', alertId }),
    });
    return validateAlertPayload(data);
  }
  