import { Transaction } from '../types';
import { TRANSACTION_CONFIG } from '../config/constants';
import { getStatusColor as getStatusColorFromColors } from '../config/colors';
import { formatDate } from './pointsCalculator';

export const getTransactionDescription = (transaction: Transaction): string => {
  if (transaction.type === 'Payment') {
    return `From ${transaction.description}`;
  }
  
  const pendingText = transaction.pending ? 'Pending - ' : '';
  return `${pendingText}Card Number Used`;
};

export const getTransactionDate = (transaction: Transaction): string => {
  const userText = transaction.authorizedUser ? ` ${transaction.authorizedUser} - ` : '';
  const dateText = formatDate(transaction.date);
  return `${userText}${dateText}`;
};

export const getPaymentMethod = (transaction: Transaction): string => {
  return transaction.type === 'Payment' 
    ? 'Bank Transfer'
    : `Card ending in 1234`;
};

export const getTransactionTooltip = (transaction: Transaction): string => {
  return getTransactionDescription(transaction);
};

export const shouldShowCashback = (transaction: Transaction): boolean => {
  return transaction.type === 'Credit';
};

export const getStatusColor = getStatusColorFromColors;
