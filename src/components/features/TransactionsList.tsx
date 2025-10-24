import React, { memo, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { WalletData, Transaction } from "../../types";
import { useTransactions } from "../../hooks/useTransactions";
import { CardBalance } from "../layout/CardBalance";
import { NoPaymentDue } from "../layout/NoPaymentDue";
import { DailyPoints } from "../layout/DailyPoints";
import { TransactionCard } from "./TransactionCard";

import { ROUTES } from "../../config/constants";

interface TransactionsListProps {
  walletData: WalletData;
}

export const TransactionsList: React.FC<TransactionsListProps> = memo(
  ({ walletData }) => {
    const navigate = useNavigate();
    const { filteredTransactions } = useTransactions(walletData.transactions);

    const recentTransactions = useMemo(() => {
      return filteredTransactions
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 10);
    }, [filteredTransactions]);

    const handleTransactionClick = useCallback(
      (transaction: Transaction) => {
        navigate(ROUTES.transaction(transaction.id), {
          state: { transaction },
        });
      },
      [navigate],
    );

    return (
      <div className="min-h-screen">
        <div className="max-w-md mx-auto min-h-screen">
          <div className="px-6 py-6 space-y-6">
            <div className="flex [&>*]:w-1/2 h-[180px] min-h-fit">
              <div className="flex-col [&>*]:h-1/2 [&>*:first-child]:mb-2 min-h-fit [&>*:last-child]:mt-2 mr-2">
                <CardBalance
                  cardLimit={walletData.cardLimit}
                  cardBalance={walletData.cardBalance}
                />
                <DailyPoints />
              </div>
              <NoPaymentDue />
            </div>

            {/* Latest Transactions */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Latest Transactions
              </h2>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {recentTransactions.map((transaction) => (
                  <TransactionCard
                    key={transaction.id}
                    transaction={transaction}
                    onClick={handleTransactionClick}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

TransactionsList.displayName = "TransactionsList";
