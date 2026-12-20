import { useState, useEffect, useCallback } from 'react';
import {
  IS_MOCK_MODE,
  getAlert,
  confirmAlert as apiConfirmAlert,
  triggerReplay as apiTriggerReplay,
} from '../services/api';

function getSavedFarmerProfile() {
  try {
    const raw = localStorage.getItem('paalaPehraFarmer');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useAlert() {
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState(null);
  const [confirmSuccess, setConfirmSuccess] = useState(false);

  const loadAlert = useCallback(async () => {
    setLoading(true);
    setError(null);
    const profile = getSavedFarmerProfile();
    const plotId = profile.plotId || 'plot-01';
    const alertId = `${plotId}#replay-frost-night`;

    try {
      let data;
      try {
        data = await getAlert(alertId);
        // If a new farmer registered with a different crop/location for the same plotId, refresh via replay
        const cropMismatch = profile.crop && data.crop !== profile.crop;
        const locMismatch = profile.locationLabel && data.locationLabel !== profile.locationLabel;
        if (!IS_MOCK_MODE && (cropMismatch || locMismatch)) {
          throw new Error('Profile updated; refreshing advisory');
        }
      } catch (firstErr) {
        if (IS_MOCK_MODE) throw firstErr;
        // Fresh DynamoDB table: seed replay advisory via POST /replay, then wait briefly for Polly stream
        try {
          data = await apiTriggerReplay({
            plotId,
            crop: profile.crop || 'potato',
            locationLabel: profile.locationLabel,
            lat: profile.lat,
            lon: profile.lon,
          });
        } catch {
          data = await apiTriggerReplay({
            plotId,
            crop: 'potato',
            locationLabel: profile.locationLabel,
            lat: profile.lat,
            lon: profile.lon,
          });
        }
        for (let attempt = 0; attempt < 4; attempt += 1) {
          if (data?.audioUrl && data.status !== 'PENDING_VOICE') break;
          await new Promise((r) => setTimeout(r, 2000));
          try {
            data = await getAlert(data.alertId || alertId);
          } catch {
            // Keep replay response if stream is still finishing
          }
        }
      }
      setAlert(data);
      setConfirmSuccess(data.status === 'CONFIRMED');
    } catch (err) {
      setError(err.message || 'Failed to load frost advisory.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAlert();
  }, [loadAlert]);

  const handleConfirm = useCallback(async () => {
    if (!alert || confirming || alert.status === 'CONFIRMED') return;
    setConfirming(true);
    setConfirmError(null);
    try {
      const updated = await apiConfirmAlert(alert.alertId);
      setAlert(updated);
      setConfirmSuccess(updated.status === 'CONFIRMED');
    } catch (err) {
      setConfirmError(
        err.message || 'पुष्टि सेव नहीं हो सकी। कृपया पुनः प्रयास करें। (Could not confirm. Retry.)'
      );
    } finally {
      setConfirming(false);
    }
  }, [alert, confirming]);

  return {
    alert,
    setAlert,
    loading,
    error,
    confirming,
    confirmError,
    confirmSuccess,
    reload: loadAlert,
    confirmAlert: handleConfirm,
  };
}
