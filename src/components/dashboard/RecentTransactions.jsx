import React from 'react';
import { formatCurrency, formatRelativeTime } from '../../utils/formatters';

const RecentTransactions = ({ transactions, onRefresh }) => {
  return (
    <div className="transactions-card">
      <div className="card-header">
        <h3>🧾 Recent Transactions</h3>
        <button onClick={onRefresh} className="refresh-btn">🔄</button>
      </div>
      <div className="transactions-list">
        {transactions.map(transaction => (
          <div key={transaction.id} className="transaction-item">
            <div className="transaction-info">
              <strong>{transaction.fuel_type}</strong>
              <span>{transaction.quantity}L</span>
              <small>{formatRelativeTime(transaction.created_at)}</small>
            </div>
            <div className="transaction-amount">
              {formatCurrency(transaction.total_amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;