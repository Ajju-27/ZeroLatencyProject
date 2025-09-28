import { useState } from 'react';
import { AppProvider } from '@/context/AppContext';
import Auth from '@/components/Auth';
import Navigation from '@/components/Navigation';
import Dashboard from '@/components/Dashboard';
import ProductListing from '@/components/ProductListing';
import Cart from '@/components/Cart';
import Orders from '@/components/Orders';
import Recommendations from '@/components/Recommendations';
import Payment from '@/components/Payment';
import Footer from '@/components/Footer';

const Index = () => {
  const [user, setUser] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (userId: string) => {
    setUser(userId);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'menu': return <ProductListing />;
      case 'cart': return <Cart onViewChange={setCurrentView} />;
      case 'orders': return <Orders onViewChange={setCurrentView} />;
      case 'recommendations': return <Recommendations onViewChange={setCurrentView} />;
      case 'payment': return <Payment onViewChange={setCurrentView} />;
      default: return <Dashboard />;
    }
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Navigation currentView={currentView} onViewChange={setCurrentView} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderView()}
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default Index;
