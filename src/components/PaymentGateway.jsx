import React, { useState } from 'react';
import { 
  CreditCard, 
  Smartphone, 
  Globe, 
  Shield, 
  Settings,
  BarChart3,
  TrendingUp,
  DollarSign,
  Users
} from 'lucide-react';

const PaymentGateway = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock payment method data
  const paymentMethods = [
    {
      name: 'Credit/Debit Cards',
      icon: CreditCard,
      enabled: true,
      fee: '2.9% + 30¢',
      description: 'Accept Visa, Mastercard, American Express, and more'
    },
    {
      name: 'Digital Wallets',
      icon: Smartphone,
      enabled: true,
      fee: '2.9% + 30¢',
      description: 'Apple Pay, Google Pay, PayPal, and other wallets'
    },
    {
      name: 'Bank Transfers',
      icon: Globe,
      enabled: false,
      fee: '0.8%',
      description: 'Direct bank transfers and ACH payments'
    },
    {
      name: 'Buy Now, Pay Later',
      icon: Shield,
      enabled: false,
      fee: '2.9% + 30¢',
      description: 'Klarna, Afterpay, and other BNPL options'
    }
  ];

  // Mock analytics data
  const analyticsData = [
    {
      name: 'Total Processed',
      value: '$45,239.50',
      change: '+12.5%',
      icon: DollarSign
    },
    {
      name: 'Successful Payments',
      value: '98.2%',
      change: '+0.3%',
      icon: TrendingUp
    },
    {
      name: 'Unique Customers',
      value: '1,234',
      change: '+8.7%',
      icon: Users
    },
    {
      name: 'Average Transaction',
      value: '$67.45',
      change: '+5.2%',
      icon: BarChart3
    }
  ];

  const recentTransactions = [
    {
      id: 'TXN-001',
      customer: 'Sarah Johnson',
      amount: 249.00,
      method: 'Visa ****1234',
      status: 'completed',
      timestamp: '2024-01-15 14:30'
    },
    {
      id: 'TXN-002',
      customer: 'Mike Chen',
      amount: 89.50,
      method: 'Apple Pay',
      status: 'completed',
      timestamp: '2024-01-15 12:15'
    },
    {
      id: 'TXN-003',
      customer: 'Emma Wilson',
      amount: 156.75,
      method: 'PayPal',
      status: 'pending',
      timestamp: '2024-01-15 10:45'
    }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Analytics Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {analyticsData.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <div className="ml-5">
                  <p className="text-sm font-medium text-text-secondary">{metric.name}</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-bold text-text-primary">{metric.value}</p>
                    <p className="ml-2 text-sm font-medium text-green-600">{metric.change}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Transaction ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Payment Method
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Timestamp
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text-primary">
                    {transaction.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    {transaction.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    ${transaction.amount.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {transaction.method}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      transaction.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {transaction.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderMethods = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Payment Methods</h3>
        <p className="text-text-secondary mb-6">
          Choose which payment methods to accept from your customers. Each method has different processing fees and availability.
        </p>
        
        <div className="space-y-4">
          {paymentMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center space-x-4">
                  <Icon className="w-6 h-6 text-primary" />
                  <div>
                    <h4 className="text-sm font-medium text-text-primary">{method.name}</h4>
                    <p className="text-sm text-text-secondary">{method.description}</p>
                    <p className="text-xs text-text-secondary mt-1">Fee: {method.fee}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={method.enabled}
                      onChange={() => {}}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                  <button className="text-primary hover:text-blue-700 text-sm font-medium">
                    Configure
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Integration Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              API Keys
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-text-secondary mb-1">Publishable Key</label>
                <input
                  type="text"
                  value="pk_test_..."
                  className="input-field font-mono text-sm"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs text-text-secondary mb-1">Secret Key</label>
                <input
                  type="password"
                  value="sk_test_..."
                  className="input-field font-mono text-sm"
                  readOnly
                />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Webhook URL
            </label>
            <input
              type="url"
              value="https://your-domain.com/webhooks/stripe"
              className="input-field"
              readOnly
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">General Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Currency
            </label>
            <select className="input-field max-w-xs">
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>
          
          <div>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
              <span className="text-sm text-text-primary">Enable automatic tax calculation</span>
            </label>
          </div>
          
          <div>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
              <span className="text-sm text-text-primary">Send payment receipts to customers</span>
            </label>
          </div>
          
          <div>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
              <span className="text-sm text-text-primary">Enable fraud detection</span>
            </label>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Security Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              3D Secure Authentication
            </label>
            <select className="input-field max-w-xs">
              <option value="automatic">Automatic (Recommended)</option>
              <option value="required">Always Required</option>
              <option value="disabled">Disabled</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Risk Level Threshold
            </label>
            <select className="input-field max-w-xs">
              <option value="normal">Normal</option>
              <option value="elevated">Elevated</option>
              <option value="highest">Highest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Payout Schedule</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Payout Frequency
            </label>
            <select className="input-field max-w-xs">
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="manual">Manual</option>
            </select>
          </div>
          
          <div>
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
              <span className="text-sm text-text-primary">Enable instant payouts</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Payment Gateway</h1>
        <p className="mt-2 text-text-secondary">
          Manage payment processing, methods, and security settings.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: BarChart3 },
            { id: 'methods', name: 'Payment Methods', icon: CreditCard },
            { id: 'settings', name: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'methods' && renderMethods()}
      {activeTab === 'settings' && renderSettings()}
    </div>
  );
};

export default PaymentGateway;