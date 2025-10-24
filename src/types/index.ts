// Base types
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// Transaction types
export type TransactionType = "Credit" | "Payment";
export type TransactionStatus = "pending" | "completed" | "failed";

export interface Transaction extends BaseEntity {
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  pending: boolean;
  authorizedUser?: string;
  icon: string;
  status: TransactionStatus;
  category?: string;
  location?: {
    city: string;
    state: string;
  };
}

// Wallet types
export interface WalletData {
  cardLimit: number;
  cardBalance: number;
  transactions: Transaction[];
  user?: User;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// API types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

// Component prop types
export interface TransactionCardProps {
  transaction: Transaction;
  onClick: (transaction: Transaction) => void;
  className?: string;
}

export interface CardBalanceProps {
  cardLimit: number;
  cardBalance: number;
  className?: string;
}

// Hook types
export interface UseWalletDataReturn {
  data: WalletData | null;
  loading: boolean;
  error: ApiError | null;
  refetch: () => void;
}

export interface UseTransactionsReturn {
  transactions: Transaction[];
  loading: boolean;
  error: ApiError | null;
  filters: TransactionFilters;
  setFilters: (filters: TransactionFilters) => void;
  filteredTransactions: Transaction[];
}

export interface TransactionFilters {
  type: "all" | TransactionType;
  dateRange: "week" | "month" | "year" | "all";
  amount: {
    min: number;
    max: number;
  };
  search: string;
}

// Legacy types for backward compatibility
export interface SeasonInfo {
  name: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

export interface PointsInfo {
  currentSeason: string;
  currentDay: number;
  points: number;
}
