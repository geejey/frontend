// frontend/src/components/dashboard/QuickSale.jsx
import React, { useState } from 'react';
import { dashboardService } from '../../services/dashboardService';
import Button from '../common/Button';
import { formatCurrency } from '../../utils/formatters';
import '../../styles/components/QuickSale.css';

const QuickSale = ({ fuelTypes, onSaleComplete }) => {
  const [sale, setSale] = useState({
    fuel_type_id: '',
    quantity: '',
    customer_name: '',
    payment_method: 'cash'
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSale(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await dashboardService.createTransaction(sale);
      
      // Reset form
      setSale({
        fuel_type_id: '',
        quantity: '',
        customer_name: '',
        payment_method: 'cash'
      });
      
      // Refresh dashboard data
      onSaleComplete();
      
      // Show success message (you could use a toast notification here)
      alert('Sale recorded successfully! 🎉');
    } catch (error) {
      alert('Sale failed: ' + (error.response?.data?.error || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  // Calculate total
  const selectedFuel = fuelTypes.find(f => f.id == sale.fuel_type_id);
  const total = selectedFuel && sale.quantity 
    ? (parseFloat(sale.quantity) * parseFloat(selectedFuel.price_per_liter))
    : 0;

  const isFormValid = sale.fuel_type_id && sale.quantity && parseFloat(sale.quantity) > 0;

  return (
    <div className="quick-sale-card">
      <div className="card-header">
        <h3>💰 Quick Sale</h3>
        <p>Process fuel transactions instantly</p>
      </div>

      <form onSubmit={handleSubmit} className="quick-sale-form">
        <div className="form-group">
          <label>Fuel Type</label>
          <select
            name="fuel_type_id"
            value={sale.fuel_type_id}
            onChange={handleInputChange}
            required
            disabled={loading}
          >
            <option value="">Select Fuel Type</option>
            {fuelTypes.map(fuel => (
              <option key={fuel.id} value={fuel.id}>
                {fuel.name} - {formatCurrency(fuel.price_per_liter)}/L
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Quantity (Liters)</label>
          <input
            type="number"
            name="quantity"
            step="0.01"
            min="0.01"
            placeholder="Enter liters"
            value={sale.quantity}
            onChange={handleInputChange}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Customer Name (Optional)</label>
          <input
            type="text"
            name="customer_name"
            placeholder="Enter customer name"
            value={sale.customer_name}
            onChange={handleInputChange}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select
            name="payment_method"
            value={sale.payment_method}
            onChange={handleInputChange}
            disabled={loading}
          >
            <option value="cash">💵 Cash</option>
            <option value="card">💳 Card</option>
            <option value="mobile">📱 Mobile Money</option>
          </select>
        </div>

        {/* Total Display */}
        <div className="total-display">
          <div className="total-label">Total Amount:</div>
          <div className="total-amount">
            {formatCurrency(total)}
          </div>
        </div>

        <Button
          type="submit"
          loading={loading}
          disabled={!isFormValid}
          fullWidth
          variant="success"
          size="large"
        >
          {loading ? 'Processing Sale...' : 'Complete Sale'}
        </Button>
      </form>
    </div>
  );
};

export default QuickSale;