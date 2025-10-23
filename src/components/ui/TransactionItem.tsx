import React from 'react';

interface TransactionItemProps {
  label: string;
  value: string | React.ReactNode;
  isLast?: boolean;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ 
  label, 
  value, 
  isLast = false,
  className = '',
  valueClassName = 'font-medium text-gray-900 text-right max-w-xs',
  labelClassName = 'text-gray-600'
}) => {
  return (
    <div className={`flex justify-between items-center py-3 [last-child]:border-b border-gray-100' : ''} ${className}`}>
      <span className={labelClassName}>{label}</span>
      <span className={valueClassName}>
        {value}
      </span>
    </div>
  );
};
