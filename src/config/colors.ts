export const COLORS = {
  // iOS System Colors
  ios: {
    blue: "#007AFF",
    green: "#34C759",
    red: "#FF3B30",
    orange: "#FF9500",
    yellow: "#FFCC00",
    purple: "#AF52DE",
    pink: "#FF2D92",
    gray: {
      100: "#F2F2F7",
      200: "#E5E5EA",
      300: "#D1D1D6",
      400: "#C7C7CC",
      500: "#AEAEB2",
      600: "#8E8E93",
      700: "#636366",
      800: "#48484A",
      900: "#1C1C1E",
    },
  },

  // Transaction Type Colors
  transaction: {
    credit: "#1C1C1E", // Dark gray for credit transactions
    payment: "#34C759", // Green for payments
    pending: "#FF9500", // Orange for pending
    completed: "#34C759", // Green for completed
  },

  // Background Colors
  background: {
    primary: "#F2F2F7",
    card: "#FFFFFF",
    hover: "#F9F9F9",
  },
} as const;

export const getTransactionColor = (
  type: "Credit" | "Payment",
  pending?: boolean,
) => {
  if (pending) return COLORS.transaction.pending;
  if (type === "Payment") return COLORS.transaction.payment;
  return COLORS.transaction.credit;
};

export const getStatusColor = (pending: boolean) => {
  return pending ? COLORS.transaction.pending : COLORS.transaction.completed;
};
