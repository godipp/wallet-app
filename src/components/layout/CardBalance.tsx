import React from "react";

import { CardBalanceProps } from "../../types";

export const CardBalance: React.FC<CardBalanceProps> = ({
  cardLimit,
  cardBalance,
  className = "",
}) => {
  const availableAmount = cardLimit - cardBalance;

  return (
    <div
      className={`bg-white rounded-lg p-2 shadow-sm border border-gray-100 flex flex-col ${className}`}
    >
      <h2 className="text-sm mt-auto">Card Balance</h2>
      <div className="text-2xl font-bold text-gray-900">
        ${cardBalance.toFixed(2)}
      </div>
      <div className="text-sm text-gray-400 mb-auto">
        ${availableAmount.toFixed(2)} Available
      </div>
    </div>
  );
};
