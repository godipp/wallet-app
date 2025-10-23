import { Transaction } from '../types';
import { TRANSACTION_CONFIG } from '../config/constants';
import { getStatusColor as getStatusColorFromColors } from '../config/colors';

export const getTransactionDescription = (transaction: Transaction): string => {
  if (transaction.type === 'Payment') {
    return `From ${transaction.description}`;
  }
  
  const pendingText = transaction.pending ? 'Pending - ' : '';
  const userText = transaction.authorizedUser ? ` ${transaction.authorizedUser}` : '';
  return `${pendingText}Card Number Used${userText}`;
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
