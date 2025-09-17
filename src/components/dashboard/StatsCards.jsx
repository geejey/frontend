// frontend/src/components/dashboard/StatsCards.jsx
import React from 'react';
import '../../styles/components/StatsCards.css';

const StatCard = ({ title, value, subtitle, icon, trend, color = 'primary' }) => (
  <div className={`stat-card stat-card-${color}`}>
    <div className="stat-icon">
      {icon}
    </div>
    <div className="stat-content">
      <h3 className="stat-title">{title}</h3>
      <div className="stat-value">{value}</div>
      <div className="stat-subtitle">
        {subtitle}
        {trend && (
          <span className={`stat-trend ${trend > 0 ? 'positive' : 'negative'}`}>
            {trend > 0 ? '↗️' : '↘️'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  </div>
);

const StatsCards = ({ stats }) => {
  const {
    todaySales,
    transactionsCount,
    inventory,
    recentTransactions
  } = stats;

  const formatCurrency = (amount) => `KSh ${amount.toLocaleString()}`;

  const statsData = [
    {
      title: "Today's Sales",
      value: formatCurrency(todaySales),
      subtitle: `${transactionsCount} transactions`,
      icon: "📊",
      trend: 12, // You can calculate this from yesterday's data
      color: "success"
    },
    {
      title: "Active Fuel Types",
      value: inventory.length,
      subtitle: "Available products",
      icon: "⛽",
      color: "info"
    },
    {
      title: "System Status",
      value: "Online",
      subtitle: "All systems operational",
      icon: "🔥",
      color: "success"
    },
    {
      title: "Recent Activity",
      value: recentTransactions.length,
      subtitle: "Latest transactions",
      icon: "🧾",
      color: "warning"
    }
  ];

  return (
    <div className="stats-grid">
      {statsData.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsCards;