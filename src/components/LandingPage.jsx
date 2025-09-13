import React from 'react';
import { 
  ShoppingCart, 
  DollarSign, 
  Calendar, 
  FileText, 
  CreditCard,
  BarChart3,
  ArrowRight,
  Check
} from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: BarChart3,
      title: 'Omnichannel Sales Dashboard',
      description: 'Unified view of sales across all channels - online stores, social media, and more.'
    },
    {
      icon: DollarSign,
      title: 'Instant Payouts',
      description: 'Get paid immediately upon sale completion. No more waiting for payments.'
    },
    {
      icon: Calendar,
      title: 'Micro-Booking & Client Management',
      description: 'Manage appointments and client communications in one place.'
    },
    {
      icon: FileText,
      title: 'Automated Invoicing',
      description: 'Generate invoices automatically and send payment reminders.'
    },
    {
      icon: CreditCard,
      title: 'Simplified Payment Gateway',
      description: 'Accept payments securely with support for cards and digital wallets.'
    }
  ];

  const pricingTiers = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: ['Up to 10 transactions/month', 'Basic dashboard', 'Email support'],
      highlighted: false
    },
    {
      name: 'Basic',
      price: '$29',
      description: 'For growing businesses',
      features: ['Up to 500 transactions/month', 'Advanced analytics', 'Priority support', 'Automated invoicing'],
      highlighted: true
    },
    {
      name: 'Pro',
      price: '$79',
      description: 'For established businesses',
      features: ['Unlimited transactions', 'Advanced integrations', '24/7 support', 'Custom branding', 'API access'],
      highlighted: false
    }
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">SwiftSale</h1>
            </div>
            <button 
              onClick={onGetStarted}
              className="primary-button"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
                Smart Business needs and app
                <span className="block text-primary">With Your Business</span>
              </h1>
              <p className="mt-6 text-xl text-text-secondary leading-8">
                All-in-one payment operation and multi-channel commerce 
                technology for solopreneurs and small businesses. Track sales, 
                get instant payouts, and manage clients effortlessly.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onGetStarted}
                  className="primary-button flex items-center justify-center"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button className="secondary-button">
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:col-span-5">
              <div className="relative">
                {/* Mock device showcasing the app */}
                <div className="bg-surface rounded-2xl p-8 shadow-card">
                  <div className="bg-gray-100 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      </div>
                      <div className="text-sm text-text-secondary">SwiftSale Dashboard</div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-primary/20 rounded w-3/4"></div>
                      <div className="h-4 bg-accent/20 rounded w-1/2"></div>
                      <div className="h-8 bg-gray-200 rounded"></div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-16 bg-primary/10 rounded"></div>
                        <div className="h-16 bg-accent/10 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Everything you need to grow your business
            </h2>
            <p className="mt-4 text-xl text-text-secondary">
              Streamline your sales, payments, and customer management with our comprehensive platform.
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-text-primary">
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-xl text-text-secondary">
              Choose the plan that's right for your business size and needs.
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index} 
                className={`card ${tier.highlighted ? 'ring-2 ring-primary' : ''} relative`}
              >
                {tier.highlighted && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-text-primary">{tier.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-text-primary">{tier.price}</span>
                    <span className="text-text-secondary">/month</span>
                  </div>
                  <p className="mt-2 text-text-secondary">{tier.description}</p>
                </div>
                
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-accent mr-3" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={onGetStarted}
                  className={`w-full mt-8 ${tier.highlighted ? 'primary-button' : 'secondary-button'}`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to transform your business?
          </h2>
          <p className="mt-4 text-xl text-blue-100">
            Join thousands of creators and small businesses already using SwiftSale.
          </p>
          <button 
            onClick={onGetStarted}
            className="mt-8 bg-white text-primary px-8 py-4 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200"
          >
            Start Your Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white">SwiftSale</h3>
            <p className="mt-2 text-gray-400">
              Your instant sales & payouts hub for creators and small businesses.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;