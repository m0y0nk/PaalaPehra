import { useState, useEffect, useCallback } from 'react';
import { getAlert, confirmAlert as apiConfirmAlert } from '../services/api';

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
    try {
      const data = await getAlert();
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
