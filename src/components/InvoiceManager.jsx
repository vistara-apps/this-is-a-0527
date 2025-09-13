import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter,
  Send,
  Download,
  Eye,
  Edit,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const InvoiceManager = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewInvoiceForm, setShowNewInvoiceForm] = useState(false);

  // Mock invoice data
  const invoices = [
    {
      id: 'INV-001',
      clientName: 'Sarah Johnson',
      clientEmail: 'sarah@example.com',
      amount: 1200.00,
      status: 'paid',
      dueDate: '2024-01-15',
      createdAt: '2024-01-01',
      paidAt: '2024-01-14',
      items: [
        { description: 'Website Design', quantity: 1, rate: 800.00 },
        { description: 'Logo Design', quantity: 1, rate: 400.00 }
      ]
    },
    {
      id: 'INV-002',
      clientName: 'Mike Chen',
      clientEmail: 'mike@example.com',
      amount: 750.00,
      status: 'sent',
      dueDate: '2024-01-20',
      createdAt: '2024-01-05',
      sentAt: '2024-01-05',
      items: [
        { description: 'Brand Identity Package', quantity: 1, rate: 750.00 }
      ]
    },
    {
      id: 'INV-003',
      clientName: 'Emma Wilson',
      clientEmail: 'emma@example.com',
      amount: 450.00,
      status: 'overdue',
      dueDate: '2024-01-10',
      createdAt: '2023-12-25',
      sentAt: '2023-12-25',
      items: [
        { description: 'Consultation Session', quantity: 3, rate: 150.00 }
      ]
    },
    {
      id: 'INV-004',
      clientName: 'David Brown',
      clientEmail: 'david@example.com',
      amount: 2100.00,
      status: 'draft',
      dueDate: '2024-01-25',
      createdAt: '2024-01-15',
      items: [
        { description: 'E-commerce Website', quantity: 1, rate: 1800.00 },
        { description: 'SEO Setup', quantity: 1, rate: 300.00 }
      ]
    }
  ];

  const [newInvoice, setNewInvoice] = useState({
    clientName: '',
    clientEmail: '',
    dueDate: '',
    items: [{ description: '', quantity: 1, rate: 0 }]
  });

  const handleNewInvoice = (e) => {
    e.preventDefault();
    // In real app, this would create a new invoice
    console.log('Creating new invoice:', newInvoice);
    setShowNewInvoiceForm(false);
    setNewInvoice({
      clientName: '',
      clientEmail: '',
      dueDate: '',
      items: [{ description: '', quantity: 1, rate: 0 }]
    });
  };

  const addInvoiceItem = () => {
    setNewInvoice({
      ...newInvoice,
      items: [...newInvoice.items, { description: '', quantity: 1, rate: 0 }]
    });
  };

  const updateInvoiceItem = (index, field, value) => {
    const updatedItems = newInvoice.items.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    );
    setNewInvoice({ ...newInvoice, items: updatedItems });
  };

  const removeInvoiceItem = (index) => {
    if (newInvoice.items.length > 1) {
      const updatedItems = newInvoice.items.filter((_, i) => i !== index);
      setNewInvoice({ ...newInvoice, items: updatedItems });
    }
  };

  const filteredInvoices = invoices.filter(invoice =>
    invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'sent':
        return <Send className="w-5 h-5 text-blue-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'draft':
        return <FileText className="w-5 h-5 text-gray-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'sent':
        return 'bg-blue-100 text-blue-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateInvoiceTotal = (items) => {
    return items.reduce((total, item) => total + (item.quantity * item.rate), 0);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Invoice Manager</h1>
          <p className="mt-2 text-text-secondary">
            Create, send, and track invoices for your services.
          </p>
        </div>
        <button
          onClick={() => setShowNewInvoiceForm(true)}
          className="mt-4 sm:mt-0 primary-button flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Invoice
        </button>
      </div>

      {/* Invoice Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">Total Invoices</p>
              <p className="text-2xl font-bold text-text-primary">{invoices.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">Paid</p>
              <p className="text-2xl font-bold text-text-primary">
                ${invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">Pending</p>
              <p className="text-2xl font-bold text-text-primary">
                ${invoices.filter(inv => inv.status === 'sent').reduce((sum, inv) => sum + inv.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">Overdue</p>
              <p className="text-2xl font-bold text-text-primary">
                ${invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search invoices..."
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

      {/* Invoices List */}
      <div className="space-y-4">
        {filteredInvoices.map((invoice) => (
          <div key={invoice.id} className="card hover:shadow-lg transition-shadow duration-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getStatusIcon(invoice.status)}
                  <h3 className="text-lg font-medium text-text-primary">{invoice.id}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-text-primary">{invoice.clientName}</p>
                    <p className="text-text-secondary">{invoice.clientEmail}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Amount: <span className="font-medium text-text-primary">${invoice.amount.toFixed(2)}</span></p>
                    <p className="text-text-secondary">Due: {invoice.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-text-secondary">Created: {invoice.createdAt}</p>
                    {invoice.paidAt && (
                      <p className="text-text-secondary">Paid: {invoice.paidAt}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-wrap gap-2">
                <button className="secondary-button text-sm flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
                <button className="secondary-button text-sm flex items-center">
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </button>
                {invoice.status !== 'paid' && (
                  <button className="primary-button text-sm flex items-center">
                    <Send className="w-4 h-4 mr-1" />
                    Send
                  </button>
                )}
                <button className="secondary-button text-sm flex items-center">
                  <Download className="w-4 h-4 mr-1" />
                  PDF
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Invoice Modal */}
      {showNewInvoiceForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-4xl max-h-90vh overflow-y-auto">
            <h3 className="text-lg font-medium text-text-primary mb-4">Create New Invoice</h3>
            <form onSubmit={handleNewInvoice} className="space-y-6">
              {/* Client Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={newInvoice.clientName}
                    onChange={(e) => setNewInvoice({ ...newInvoice, clientName: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Client Email
                  </label>
                  <input
                    type="email"
                    value={newInvoice.clientEmail}
                    onChange={(e) => setNewInvoice({ ...newInvoice, clientEmail: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={newInvoice.dueDate}
                  onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                  className="input-field max-w-xs"
                  required
                />
              </div>

              {/* Invoice Items */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-sm font-medium text-text-primary">
                    Invoice Items
                  </label>
                  <button
                    type="button"
                    onClick={addInvoiceItem}
                    className="text-primary hover:text-blue-700 text-sm font-medium"
                  >
                    + Add Item
                  </button>
                </div>
                
                <div className="space-y-3">
                  {newInvoice.items.map((item, index) => (
                    <div key={index} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-text-secondary mb-1">Description</label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateInvoiceItem(index, 'description', e.target.value)}
                          className="input-field"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-text-secondary mb-1">Quantity</label>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateInvoiceItem(index, 'quantity', parseInt(e.target.value))}
                          className="input-field"
                          required
                        />
                      </div>
                      <div className="flex items-end space-x-2">
                        <div className="flex-1">
                          <label className="block text-xs text-text-secondary mb-1">Rate ($)</label>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.rate}
                            onChange={(e) => updateInvoiceItem(index, 'rate', parseFloat(e.target.value))}
                            className="input-field"
                            required
                          />
                        </div>
                        {newInvoice.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeInvoiceItem(index)}
                            className="p-2 text-red-600 hover:text-red-700"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-end">
                    <div className="text-lg font-medium text-text-primary">
                      Total: ${calculateInvoiceTotal(newInvoice.items).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowNewInvoiceForm(false)}
                  className="secondary-button"
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  Create Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceManager;