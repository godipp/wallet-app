import { useState, useMemo, useCallback } from "react";

import {
  Transaction,
  TransactionFilters,
  UseTransactionsReturn,
} from "../types";

const initialFilters: TransactionFilters = {
  type: "all",
  dateRange: "all",
  amount: { min: 0, max: 10000 },
  search: "",
};

export const useTransactions = (
  transactions: Transaction[],
): UseTransactionsReturn => {
  const [filters, setFilters] = useState<TransactionFilters>(initialFilters);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      // Type filter
      if (filters.type !== "all" && transaction.type !== filters.type) {
        return false;
      }

      // Date range filter
      if (filters.dateRange !== "all") {
        const transactionDate = new Date(transaction.date);
        const now = new Date();
        const daysDiff = Math.ceil(
          (now.getTime() - transactionDate.getTime()) / (1000 * 60 * 60 * 24),
        );

        switch (filters.dateRange) {
          case "week":
            if (daysDiff > 7) return false;
            break;
          case "month":
            if (daysDiff > 30) return false;
            break;
          case "year":
            if (daysDiff > 365) return false;
            break;
        }
      }

      // Amount filter
      if (
        transaction.amount < filters.amount.min ||
        transaction.amount > filters.amount.max
      ) {
        return false;
      }

      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return (
          transaction.name.toLowerCase().includes(searchLower) ||
          transaction.description.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [transactions, filters]);

  const updateFilters = useCallback(
    (newFilters: Partial<TransactionFilters>) => {
      setFilters((prev) => ({ ...prev, ...newFilters }));
    },
    [],
  );

  return {
    transactions,
    loading: false,
    error: null,
    filters,
    setFilters: updateFilters,
    filteredTransactions,
  };
};
