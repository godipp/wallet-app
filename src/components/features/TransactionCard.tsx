import React, { memo, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { TransactionCardProps } from "../../types";
import { formatAmount } from "../../utils/pointsCalculator";
import { getIcon } from "../../config/icons";
import { getTransactionColor } from "../../config/colors";
import { getIconBgColor } from "../../utils/colorUtils";
import {
  getTransactionDescription,
  getTransactionTooltip,
  getTransactionDate,
  shouldShowCashback,
} from "../../utils/transactionUtils";
import { TRANSACTION_CONFIG } from "../../config/constants";

export const TransactionCard: React.FC<TransactionCardProps> = memo(
  ({ transaction, onClick, className = "" }) => {
    const handleClick = useCallback(() => {
      onClick(transaction);
    }, [onClick, transaction]);

    return (
      <div
        className={`px-4 py-2 border-b border-gray-100 last:border-b-0 active:bg-gray-50 transition-colors cursor-pointer ${className}`}
        onClick={handleClick}
      >
        <div className="flex items-center space-x-4">
          {/* Left Icon */}
          <div
            className={`${getIconBgColor(transaction.icon)} w-12 h-12 rounded-lg flex items-center justify-center shadow-sm`}
          >
            <FontAwesomeIcon
              icon={getIcon(transaction.icon)}
              className="text-white text-lg"
            />
          </div>

          {/* Middle Column - Text Details */}
          <div className="flex-1 min-w-0">
            <h4
              className="font-semibold text-gray-900 truncate text-base"
              title={transaction.name}
            >
              {transaction.name}
            </h4>
            <p
              className="text-sm text-gray-500 truncate"
              title={getTransactionTooltip(transaction)}
            >
              {getTransactionDescription(transaction)}
            </p>
            <p className="text-sm text-gray-400 truncate">
              {getTransactionDate(transaction)}
            </p>
          </div>

          {/* Right Column - Amount, Percentage, Chevron */}
          <div className="flex flex-col items-end mb-auto">
            <div className="flex items-center space-x-2">
              <span
                className="font-semibold text-base"
                style={{
                  color: getTransactionColor(
                    transaction.type,
                    transaction.pending,
                  ),
                }}
              >
                {formatAmount(transaction.amount, transaction.type)}
              </span>
            </div>
            {shouldShowCashback(transaction) && (
              <span className="text-xs text-gray-400 bg-gray-100 px-1 rounded">
                {TRANSACTION_CONFIG.cashbackPercentage}
              </span>
            )}
            <div className="mb-auto" />
          </div>
          <FontAwesomeIcon
            icon={getIcon("chevron-right")}
            className="text-gray-400 text-sm mt-2 mb-auto"
          />
        </div>
      </div>
    );
  },
);

TransactionCard.displayName = "TransactionCard";
