import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { allProducts } from '@/data/products';
import { 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Package, 
  Sparkles, 
  RefreshCw,
  Star,
  BarChart3
} from 'lucide-react';
import heroImage from '@/assets/hero-banner.jpg';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);

  // Mock previous purchases for demo
  const previousPurchases = allProducts.slice(0, 4);
  
  // Calculate user stats
  const totalSpent = state.orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = state.orders.length;
  const averageOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;

  const handleBuyAgain = (productId: string) => {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
      dispatch({ 
        type: 'ADD_TO_CART', 
        payload: { product, quantity: product.moq } 
      });
    }
  };

  const generateRecommendations = async () => {
    setIsLoadingRecommendations(true);
    
    // Simulate AI recommendation generation
    setTimeout(() => {
      const mockRecommendations = [
        {
          productName: "Premium Wool Blend Fabric - Navy",
          reason: "Based on your cotton fabric purchases, wool blend offers similar versatility with premium feel",
          confidence: 0.92
        },
        {
          productName: "Professional Button Collection - Mixed Colors",
          reason: "Perfect complement to your fabric purchases for complete garment production",
          confidence: 0.87
        },
        {
          productName: "Luxury Leather Accessories Set",
          reason: "Your preference for premium materials suggests interest in high-end leather goods",
          confidence: 0.81
        }
      ];
      setRecommendations(mockRecommendations);
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: mockRecommendations });
      setIsLoadingRecommendations(false);
    }, 2000);
  };

  useEffect(() => {
    if (recommendations.length === 0) {
      generateRecommendations();
    }
  }, []);

  const stats = [
    {
      title: "Total Spent",
      value: `$${totalSpent.toFixed(2)}`,
      icon: DollarSign,
      description: "Lifetime spending",
      color: "text-primary"
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      description: "Orders placed",
      color: "text-secondary"
    },
    {
      title: "Average Order",
      value: `$${averageOrderValue.toFixed(2)}`,
      icon: BarChart3,
      description: "Per order value",
      color: "text-accent"
    },
    {
      title: "Followed Products",
      value: state.followedProducts.length.toString(),
      icon: Package,
      description: "Products tracked",
      color: "text-success"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent p-8 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to Zero Latency
          </h1>
          <p className="text-xl mb-6 text-white/90">
            Your premium B2B fashion marketplace with personalized recommendations and real-time inventory management.
          </p>
          <div className="flex space-x-4">
            <Button variant="hero" size="lg" className="bg-white text-primary hover:bg-white/90">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Browse Products
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Sparkles className="w-5 h-5 mr-2" />
              AI Recommendations
            </Button>
          </div>
        </div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        ></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Previously Purchased Items */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Previously Purchased Items
            </CardTitle>
            <CardDescription>
              Quick reorder from your purchase history
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {previousPurchases.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-md object-cover"
                  />
                  <div>
                    <h4 className="font-medium">{product.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      ${product.price} x {product.moq} units
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleBuyAgain(product.id)}
                  >
                    Buy Again
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Smart Recommendations */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-secondary" />
                Smart Recommendations
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={generateRecommendations}
                disabled={isLoadingRecommendations}
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingRecommendations ? 'animate-spin' : ''}`} />
              </Button>
            </CardTitle>
            <CardDescription>
              AI-powered suggestions based on your purchase history
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoadingRecommendations ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin text-primary" />
                <span className="ml-2">Generating recommendations...</span>
              </div>
            ) : (
              recommendations.map((rec, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{rec.productName}</h4>
                    <Badge variant="success" className="ml-2">
                      <Star className="w-3 h-3 mr-1" />
                      {Math.round(rec.confidence * 100)}%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rec.reason}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Product
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;