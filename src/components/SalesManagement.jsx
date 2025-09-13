import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  Trash2,
  ShoppingCart
} from 'lucide-react';

const SalesManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewSaleForm, setShowNewSaleForm] = useState(false);

  // Mock sales data
  const sales = [
    {
      id: 'SAL-001',
      customer: 'Sarah Johnson',
      amount: 249.00,
      channel: 'Online Store',
      status: 'completed',
      date: '2024-01-15',
      items: 'Premium Design Package'
    },
    {
      id: 'SAL-002',
      customer: 'Mike Chen',
      amount: 89.50,
      channel: 'Social Media',
      status: 'completed',
      date: '2024-01-14',
      items: 'Logo Design'
    },
    {
      id: 'SAL-003',
      customer: 'Emma Wilson',
      amount: 156.75,
      channel: 'Direct Sale',
      status: 'pending',
      date: '2024-01-14',
      items: 'Website Consultation'
    },
    {
      id: 'SAL-004',
      customer: 'David Brown',
      amount: 324.00,
      channel: 'Online Store',
      status: 'completed',
      date: '2024-01-13',
      items: 'Brand Identity Package'
    }
  ];

  const [newSale, setNewSale] = useState({
    customer: '',
    amount: '',
    channel: 'Online Store',
    items: ''
  });

  const handleNewSale = (e) => {
    e.preventDefault();
    // In real app, this would create a new sale
    console.log('Creating new sale:', newSale);
    setShowNewSaleForm(false);
    setNewSale({ customer: '', amount: '', channel: 'Online Store', items: '' });
  };

  const filteredSales = sales.filter(sale =>
    sale.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Sales Management</h1>
          <p className="mt-2 text-text-secondary">
            Track and manage all your sales across different channels.
          </p>
        </div>
        <button
          onClick={() => setShowNewSaleForm(true)}
          className="mt-4 sm:mt-0 primary-button flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Sale
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search sales..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 input-field"
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="secondary-button flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </button>
            <button className="secondary-button flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Sales Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Sale ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Channel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">
                    {sale.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-text-primary">{sale.customer}</div>
                      <div className="text-sm text-text-secondary">{sale.items}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    ${sale.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {sale.channel}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      sale.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : sale.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {sale.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {sale.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary hover:text-blue-700">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-text-secondary hover:text-text-primary">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Sale Modal */}
      {showNewSaleForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-text-primary mb-4">Create New Sale</h3>
            <form onSubmit={handleNewSale} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={newSale.customer}
                  onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newSale.amount}
                  onChange={(e) => setNewSale({ ...newSale, amount: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Sales Channel
                </label>
                <select
                  value={newSale.channel}
                  onChange={(e) => setNewSale({ ...newSale, channel: e.target.value })}
                  className="input-field"
                >
                  <option value="Online Store">Online Store</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Direct Sale">Direct Sale</option>
                  <option value="Marketplace">Marketplace</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Items/Services
                </label>
                <input
                  type="text"
                  value={newSale.items}
                  onChange={(e) => setNewSale({ ...newSale, items: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewSaleForm(false)}
                  className="secondary-button"
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  Create Sale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesManagement;