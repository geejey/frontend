import React from 'react';
import { formatCurrency, formatLiters } from '../../utils/formatters';

const InventoryStatus = ({ inventory }) => {
  return (
    <div className="inventory-card">
      <h3>📦 Current Inventory</h3>
      <div className="inventory-list">
        {inventory.map(fuel => (
          <div key={fuel.name} className="inventory-item">
            <div className="fuel-info">
              <strong>{fuel.name}</strong>
              <span>{formatCurrency(fuel.price_per_liter)}/L</span>
            </div>
            <div className={`stock-level ${fuel.current_stock < 1000 ? 'low' : ''}`}>
              {formatLiters(fuel.current_stock)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryStatus;