import React from 'react';

interface TransactionItemProps {
  label?: string;
  value: string | React.ReactNode;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({ 
  label, 
  value,
  className = '',
  valueClassName = '',
  labelClassName = ''
}) => {
  return (
    <div className={`flex text-sm font-bold ${className}`}>
      {label && <span className={labelClassName + " mr-1"}>{label}</span>}
      <span className={valueClassName}>
        {value}
      </span>
    </div>
  );
};
