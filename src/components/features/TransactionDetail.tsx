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

interface TransactionDetailItem {
  label?: string;
  value: string | React.ReactNode;
  labelClassName?: string;
  valueClassName?: string;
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
  const transactionDetails: TransactionDetailItem[] = [
    {
      label: 'Status:',
      value: (
        transaction.pending ? 'Pending' : 'Completed'
      )
    },
    {
      value: transaction.description,
      valueClassName: 'font-normal text-gray-400'
    },
    {
      label: 'Total',
      value: formatAmount(transaction.amount, transaction.type),
      valueClassName: 'ml-auto'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto min-h-screen">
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
            <div className="text-sm text-gray-400">
              {transaction.name}
            </div>
            <div className="text-sm text-gray-400">
              {formatFullDate(transaction.date)}
            </div>
          </div>

          {/* Detailed Transaction Information */}
          <div className="bg-white rounded-lg px-4 py-2 shadow-sm border border-gray-100">
            <div className="[&>*:last-child]:border-t [&>*:last-child]:border-gray-200 [&>*:last-child]:mt-2 [&>*:last-child]:pt-2">
              {transactionDetails.map((detail, index) => (
                <TransactionItem
                  key={index}
                  label={detail.label}
                  value={detail.value}
                  {...(detail.labelClassName && { labelClassName: detail.labelClassName })}
                  {...(detail.valueClassName && { valueClassName: detail.valueClassName })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
