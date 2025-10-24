import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { Transaction } from "../types";
import { TransactionDetail } from "../components/features/TransactionDetail";
import { ErrorBoundary } from "../components/ui/ErrorBoundary";

const TransactionDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const transaction = location.state?.transaction as Transaction;

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Transaction not found</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <TransactionDetail transaction={transaction} />
    </ErrorBoundary>
  );
};

export default TransactionDetailPage;
