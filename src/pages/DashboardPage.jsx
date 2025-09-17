// frontend/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';

// Components
import Header from '../components/common/Header';
import Loading from '../components/common/Loading';
import StatsCards from '../components/dashboard/StatsCards';
import QuickSale from '../components/dashboard/QuickSale';
import InventoryStatus from '../components/inventory/InventoryStatus';
import RecentTransactions from '../components/dashboard/RecentTransactions';

// Services
import { dashboardService } from '../services/dashboardService';

// Styles
import '../../src/styles/pages/Dashboard.css';

const DashboardPage = ({ user, onLogout }) => {
  const [stats, setStats] = useState({
    todaySales: 0,
    transactionsCount: 0,
    inventory: [],
    recentTransactions: []
  });
  const [fuelTypes, setFuelTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setError(null);
      const [statsData, fuelData] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getFuelTypes()
      ]);
      
      setStats(statsData);
      setFuelTypes(fuelData);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setError('Failed to load dashboard data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Handle successful sale completion
  const handleSaleComplete = () => {
    fetchDashboardData();
  };

  if (loading) {
    return <Loading message="Loading dashboard..." />;
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <Header user={user} onLogout={onLogout} />
        <div className="error-content">
          <h2>⚠️ Dashboard Error</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Header user={user} onLogout={onLogout} />
      
      <main className="dashboard-content">
        {/* Stats Overview */}
        <section className="dashboard-section">
          <StatsCards stats={stats} />
        </section>

        {/* Main Content Grid */}
        <section className="dashboard-section">
          <div className="dashboard-grid">
            {/* Quick Sale */}
            <div className="grid-item quick-sale-section">
              <QuickSale 
                fuelTypes={fuelTypes}
                onSaleComplete={handleSaleComplete}
              />
            </div>

            {/* Inventory Status */}
            <div className="grid-item inventory-section">
              <InventoryStatus inventory={stats.inventory} />
            </div>

            {/* Recent Transactions */}
            <div className="grid-item transactions-section">
              <RecentTransactions 
                transactions={stats.recentTransactions}
                onRefresh={fetchDashboardData}
              />
            </div>
          </div>
        </section>

        {/* Quick Actions Bar */}
        <section className="dashboard-section">
          <div className="quick-actions">
            <h3>⚡ Quick Actions</h3>
            <div className="actions-grid">
              <button className="action-btn" onClick={() => alert('Coming soon!')}>
                📊 View Reports
              </button>
              <button className="action-btn" onClick={() => alert('Coming soon!')}>
                👥 Manage Employees
              </button>
              <button className="action-btn" onClick={() => alert('Coming soon!')}>
                🚚 Manage Suppliers
              </button>
              <button className="action-btn" onClick={() => alert('Coming soon!')}>
                ⚙️ System Settings
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;