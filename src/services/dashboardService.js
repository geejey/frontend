// frontend/src/services/dashboardService.js
import { api } from './api';

export const dashboardService = {
  // Get dashboard statistics
  async getStats() {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Get fuel types
  async getFuelTypes() {
    const response = await api.get('/fuel-types');
    return response.data;
  },

  // Create new transaction
  async createTransaction(transactionData) {
    const response = await api.post('/transactions', transactionData);
    return response.data;
  },

  // Get transactions with pagination
  async getTransactions(page = 1, limit = 10, filters = {}) {
    const params = { page, limit, ...filters };
    const response = await api.get('/transactions', { params });
    return response.data;
  },

  // Get transaction by ID
  async getTransaction(id) {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  // Update transaction
  async updateTransaction(id, updateData) {
    const response = await api.put(`/transactions/${id}`, updateData);
    return response.data;
  },

  // Delete transaction
  async deleteTransaction(id) {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  },

  // Get sales report
  async getSalesReport(startDate, endDate, groupBy = 'day') {
    const params = { start_date: startDate, end_date: endDate, group_by: groupBy };
    const response = await api.get('/reports/sales', { params });
    return response.data;
  },

  // Get inventory report
  async getInventoryReport() {
    const response = await api.get('/reports/inventory');
    return response.data;
  },

  // Update fuel prices
  async updateFuelPrice(fuelTypeId, newPrice) {
    const response = await api.patch(`/fuel-types/${fuelTypeId}/price`, {
      price_per_liter: newPrice
    });
    return response.data;
  },

  // Update fuel stock
  async updateFuelStock(fuelTypeId, quantity, type = 'add') {
    const response = await api.patch(`/fuel-types/${fuelTypeId}/stock`, {
      quantity,
      type // 'add' or 'subtract'
    });
    return response.data;
  },

  // Get low stock alerts
  async getLowStockAlerts(threshold = 1000) {
    const response = await api.get(`/inventory/low-stock?threshold=${threshold}`);
    return response.data;
  }
};