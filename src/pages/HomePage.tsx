import React, { Suspense } from "react";

import { useWalletData } from "../hooks/useWalletData";
import { TransactionsList } from "../components/features/TransactionsList";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { ErrorBoundary } from "../components/ui/ErrorBoundary";

const HomePage: React.FC = () => {
  const { data, loading, error, refetch } = useWalletData();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            Error loading wallet data: {error.message}
          </p>
          <button
            onClick={refetch}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">No wallet data available</p>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingSpinner />}>
        <TransactionsList walletData={data} />
      </Suspense>
    </ErrorBoundary>
  );
};

export default HomePage;
