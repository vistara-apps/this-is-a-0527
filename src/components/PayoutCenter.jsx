import React, { useState } from 'react';
import { 
  DollarSign, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ArrowUpRight,
  CreditCard,
  Wallet
} from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PayoutCenter = () => {
  const [selectedPayout, setSelectedPayout] = useState(null);
  const { createSession } = usePaymentContext();
  const [paid, setPaid] = useState(false);

  // Mock payout data
  const availableBalance = 1247.50;
  const pendingPayouts = [
    {
      id: 'PO-001',
      amount: 324.00,
      status: 'processing',
      requestedAt: '2024-01-15',
      estimatedArrival: '2024-01-16'
    },
    {
      id: 'PO-002',
      amount: 156.75,
      status: 'completed',
      requestedAt: '2024-01-14',
      completedAt: '2024-01-15'
    }
  ];

  const payoutHistory = [
    {
      id: 'PO-003',
      amount: 890.25,
      status: 'completed',
      requestedAt: '2024-01-10',
      completedAt: '2024-01-11'
    },
    {
      id: 'PO-004',
      amount: 445.00,
      status: 'completed',
      requestedAt: '2024-01-08',
      completedAt: '2024-01-09'
    },
    {
      id: 'PO-005',
      amount: 278.50,
      status: 'completed',
      requestedAt: '2024-01-05',
      completedAt: '2024-01-06'
    }
  ];

  const handleInstantPayout = async () => {
    try {
      await createSession();
      setPaid(true);
      // In real app, this would process the payout
      console.log('Processing instant payout...');
    } catch (error) {
      console.error('Payout failed:', error);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Payout Center</h1>
        <p className="mt-2 text-text-secondary">
          Manage your earnings and request instant payouts.
        </p>
      </div>

      {/* Balance Overview */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Wallet className="w-8 h-8 text-accent" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">Available Balance</p>
              <p className="text-2xl font-bold text-text-primary">
                ${availableBalance.toFixed(2)}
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
              <p className="text-sm font-medium text-text-secondary">Pending Payouts</p>
              <p className="text-2xl font-bold text-text-primary">
                ${pendingPayouts.reduce((sum, payout) => sum + payout.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div className="ml-5">
              <p className="text-sm font-medium text-text-secondary">This Month</p>
              <p className="text-2xl font-bold text-text-primary">
                ${payoutHistory.slice(0, 3).reduce((sum, payout) => sum + payout.amount, 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Instant Payout Section */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-medium text-text-primary">Request Instant Payout</h3>
            <p className="mt-1 text-text-secondary">
              Get your earnings instantly transferred to your connected account.
            </p>
            <div className="mt-4 flex items-center text-sm text-text-secondary">
              <ArrowUpRight className="w-4 h-4 mr-1 text-accent" />
              Instant fee: 1.5% of payout amount
            </div>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-6">
            {!paid ? (
              <button 
                onClick={handleInstantPayout}
                className="primary-button flex items-center"
                disabled={availableBalance <= 0}
              >
                <DollarSign className="w-5 h-5 mr-2" />
                Request Payout
              </button>
            ) : (
              <div className="text-accent font-medium">
                Payout Processed Successfully!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Connected Payment Methods</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
            <div className="flex items-center">
              <CreditCard className="w-5 h-5 text-primary mr-3" />
              <div>
                <p className="text-sm font-medium text-text-primary">Bank Account</p>
                <p className="text-sm text-text-secondary">**** **** **** 1234</p>
              </div>
            </div>
            <span className="text-sm text-accent font-medium">Primary</span>
          </div>
          <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-md text-text-secondary hover:border-gray-400 transition-colors duration-200">
            + Add Payment Method
          </button>
        </div>
      </div>

      {/* Payout History */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-4">Recent Payouts</h3>
        <div className="space-y-4">
          {/* Pending Payouts */}
          {pendingPayouts.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-text-secondary mb-3">Pending</h4>
              {pendingPayouts.map((payout) => (
                <div key={payout.id} className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center">
                    {getStatusIcon(payout.status)}
                    <div className="ml-3">
                      <p className="text-sm font-medium text-text-primary">{payout.id}</p>
                      <p className="text-sm text-text-secondary">
                        Requested on {payout.requestedAt}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-text-primary">
                      ${payout.amount.toFixed(2)}
                    </p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                      {payout.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Completed Payouts */}
          <div>
            <h4 className="text-sm font-medium text-text-secondary mb-3">Completed</h4>
            {payoutHistory.map((payout) => (
              <div key={payout.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center">
                  {getStatusIcon(payout.status)}
                  <div className="ml-3">
                    <p className="text-sm font-medium text-text-primary">{payout.id}</p>
                    <p className="text-sm text-text-secondary">
                      Completed on {payout.completedAt}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">
                    ${payout.amount.toFixed(2)}
                  </p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                    {payout.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayoutCenter;