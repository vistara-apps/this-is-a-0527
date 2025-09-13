import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  ShoppingCart,
  Calendar,
  FileText,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const Dashboard = () => {
  // Mock data
  const stats = [
    {
      name: 'Total Revenue',
      value: '$12,426',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign
    },
    {
      name: 'Total Sales',
      value: '156',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart
    },
    {
      name: 'Active Clients',
      value: '24',
      change: '+4.1%',
      changeType: 'positive',
      icon: Users
    },
    {
      name: 'Pending Invoices',
      value: '8',
      change: '-2.3%',
      changeType: 'negative',
      icon: FileText
    }
  ];

  const recentSales = [
    { id: 1, customer: 'Sarah Johnson', amount: '$249.00', channel: 'Online Store', status: 'completed' },
    { id: 2, customer: 'Mike Chen', amount: '$89.50', channel: 'Social Media', status: 'completed' },
    { id: 3, customer: 'Emma Wilson', amount: '$156.75', channel: 'Direct Sale', status: 'pending' },
    { id: 4, customer: 'David Brown', amount: '$324.00', channel: 'Online Store', status: 'completed' },
  ];

  const upcomingBookings = [
    { id: 1, client: 'Alice Cooper', service: 'Consultation', time: 'Today, 2:00 PM' },
    { id: 2, client: 'Bob Smith', service: 'Design Review', time: 'Tomorrow, 10:00 AM' },
    { id: 3, client: 'Carol Davis', service: 'Strategy Session', time: 'Friday, 3:00 PM' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="mt-2 text-text-secondary">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isPositive = stat.changeType === 'positive';
          
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-text-secondary truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-text-primary">
                        {stat.value}
                      </div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        isPositive ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {isPositive ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Recent Sales */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-text-primary">Recent Sales</h3>
            <button className="text-primary hover:text-blue-700 text-sm font-medium">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{sale.customer}</p>
                  <p className="text-sm text-text-secondary">{sale.channel}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-text-primary">{sale.amount}</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    sale.status === 'completed' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {sale.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-medium text-text-primary">Upcoming Bookings</h3>
            <button className="text-primary hover:text-blue-700 text-sm font-medium">
              View calendar
            </button>
          </div>
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="flex items-center space-x-4 py-3 border-b border-gray-100 last:border-b-0">
                <div className="flex-shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{booking.client}</p>
                  <p className="text-sm text-text-secondary">{booking.service}</p>
                </div>
                <div className="text-sm text-text-secondary">
                  {booking.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-medium text-text-primary mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
            <ShoppingCart className="w-5 h-5 text-primary mr-3" />
            <span className="text-sm font-medium text-text-primary">New Sale</span>
          </button>
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
            <FileText className="w-5 h-5 text-primary mr-3" />
            <span className="text-sm font-medium text-text-primary">Create Invoice</span>
          </button>
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
            <Calendar className="w-5 h-5 text-primary mr-3" />
            <span className="text-sm font-medium text-text-primary">Schedule Booking</span>
          </button>
          <button className="flex items-center justify-center p-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200">
            <DollarSign className="w-5 h-5 text-primary mr-3" />
            <span className="text-sm font-medium text-text-primary">Request Payout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;