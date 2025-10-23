export const APP_CONFIG = {
  // App Constants
  maxTransactions: 10,
  defaultCardEnding: '1234',
  defaultBankName: 'Bank Transfer'
} as const;

export const TRANSACTION_CONFIG = {
  // Cashback percentage
  cashbackPercentage: '3%',
  
  // Date formatting
  dateFormat: {
    recentDays: 7,
    yesterdayText: 'Yesterday'
  }
} as const;

export const ROUTES = {
  home: '/',
  transaction: (id: string) => `/transaction/${id}`
} as const;
