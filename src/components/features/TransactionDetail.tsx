import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Transaction } from '../../types';
import { formatAmount } from '../../utils/pointsCalculator';
import { getIcon } from '../../config/icons';
import { getPaymentMethod, getStatusColor } from '../../utils/transactionUtils';
import { ROUTES } from '../../config/constants';
import { TransactionItem } from '../ui/TransactionItem';

interface TransactionDetailProps {
  transaction: Transaction;
}

export const TransactionDetail: React.FC<TransactionDetailProps> = ({ transaction }) => {
  const navigate = useNavigate();


  const formatFullDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Define transaction details array for iteration
  const transactionDetails = [
    {
      label: 'Transaction ID',
      value: transaction.id
    },
    {
      label: 'Type',
      value: transaction.type
    },
    {
      label: 'Amount',
      value: `$${transaction.amount.toFixed(2)}`
    },
    {
      label: 'Merchant',
      value: transaction.name
    },
    {
      label: 'Description',
      value: transaction.description
    },
    {
      label: 'Date & Time',
      value: (
        <span className="text-sm">
          {formatFullDate(transaction.date)}
        </span>
      )
    },
    {
      label: 'Status',
      value: (
        <span 
          className="font-semibold"
          style={{ color: getStatusColor(transaction.pending) }}
        >
          {transaction.pending ? 'Pending' : 'Completed'}
        </span>
      )
    },
    {
      label: 'Payment Method',
      value: getPaymentMethod(transaction)
    },
    {
      label: 'Authorized User',
      value: transaction.authorizedUser || 'Not specified',
      valueClassName: transaction.authorizedUser 
        ? 'font-medium text-gray-900 text-right max-w-xs' 
        : 'font-medium text-gray-500 text-right max-w-xs'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="flex items-center">
          <button 
            onClick={() => navigate(ROUTES.home)}
            className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FontAwesomeIcon icon={getIcon('chevron-left')} className="text-blue-600" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-2">
          {/* Centered Amount as Focal Point */}
          <div className="text-center mb-8">
            <div className="text-5xl font-bold text-gray-900 mb-2">
              {formatAmount(transaction.amount, transaction.type)}
            </div>
            <div className="text-lg text-gray-600 mb-1">
              {transaction.name}
            </div>
            <div className="text-sm text-gray-400">
              {formatFullDate(transaction.date)}
            </div>
          </div>

          {/* Detailed Transaction Information */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="space-y-4">
              {transactionDetails.map((detail, index) => (
                <TransactionItem
                  key={index}
                  label={detail.label}
                  value={detail.value}
                  valueClassName={detail.valueClassName}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
