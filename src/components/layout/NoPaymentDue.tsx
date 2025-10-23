import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getIcon } from '../../config/icons';

export const NoPaymentDue: React.FC = () => {
  return (
    <div className="bg-white flex flex-col rounded-lg p-2 shadow-sm border border-gray-100">
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <h3 className="text-sm text-gray-900 mb-1">
            No Payment Due
          </h3>
          <p className="text-sm text-gray-500">
            You've paid your September balance.
          </p>
        </div>
      </div>
        <div className="ml-auto mt-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
          <FontAwesomeIcon 
            icon={getIcon('check')} 
            className="text-gray-900 text-xl"
          />
        </div>
    </div>
  );
};
