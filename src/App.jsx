import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SalesManagement from './components/SalesManagement';
import PayoutCenter from './components/PayoutCenter';
import BookingManager from './components/BookingManager';
import InvoiceManager from './components/InvoiceManager';
import PaymentGateway from './components/PaymentGateway';
import LandingPage from './components/LandingPage';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [user, setUser] = useState(null);

  const handleLogin = () => {
    // Mock login - in real app this would authenticate
    setUser({
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      subscriptionTier: 'Pro'
    });
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    if (!user && currentView === 'landing') {
      return <LandingPage onGetStarted={handleLogin} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'sales':
        return <SalesManagement />;
      case 'payouts':
        return <PayoutCenter />;
      case 'bookings':
        return <BookingManager />;
      case 'invoices':
        return <InvoiceManager />;
      case 'payments':
        return <PaymentGateway />;
      default:
        return <Dashboard />;
    }
  };

  if (!user && currentView === 'landing') {
    return renderCurrentView();
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        user={user}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;