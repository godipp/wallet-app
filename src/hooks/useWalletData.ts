import { useState, useEffect, useCallback } from 'react';
import { WalletData, ApiError } from '../types';

interface UseWalletDataReturn {
  data: WalletData | null;
  loading: boolean;
  error: ApiError | null;
  refetch: () => void;
}

export const useWalletData = (): UseWalletDataReturn => {
  const [data, setData] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/data/transactions.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const walletData: WalletData = await response.json();
      setData(walletData);
    } catch (err) {
      const apiError: ApiError = {
        message: err instanceof Error ? err.message : 'Unknown error occurred',
        code: 'FETCH_ERROR',
        status: 500
      };
      setError(apiError);
      console.error('Error fetching wallet data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
};
