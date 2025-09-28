import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { allProducts } from '@/data/products';
import { 
  Sparkles, 
  RefreshCw, 
  Star, 
  TrendingUp, 
  Brain, 
  ShoppingCart,
  Eye,
  Zap
} from 'lucide-react';

interface RecommendationsProps {
  onViewChange: (view: string) => void;
}

const Recommendations: React.FC<RecommendationsProps> = ({ onViewChange }) => {
  const { state, dispatch } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const generateRecommendations = async () => {
    setIsLoading(true);
    
    // Simulate AI recommendation generation
    setTimeout(() => {
      const mockRecommendations = [
        {
          productName: "Premium Wool Blend Fabric - Navy",
          reason: "Based on your cotton fabric purchases, wool blend offers similar versatility with premium feel for winter collections",
          confidence: 0.92,
          category: "raw-materials",
          priceRange: "$35-45",
          tags: ["seasonal", "premium", "versatile"]
        },
        {
          productName: "Professional Button Collection - Mixed Colors",
          reason: "Perfect complement to your fabric purchases for complete garment production workflow",
          confidence: 0.87,
          category: "raw-materials", 
          priceRange: "$15-30",
          tags: ["complementary", "essential", "manufacturing"]
        },
        {
          productName: "Luxury Leather Accessories Set",
          reason: "Your preference for premium materials and accessories suggests strong interest in high-end leather goods",
          confidence: 0.81,
          category: "accessories",
          priceRange: "$75-150",
          tags: ["luxury", "accessories", "premium"]
        },
        {
          productName: "Advanced Sewing Machine Needles",
          reason: "Essential tools for working with the variety of fabrics in your purchase history",
          confidence: 0.79,
          category: "raw-materials",
          priceRange: "$12-25",
          tags: ["tools", "essential", "manufacturing"]
        },
        {
          productName: "Designer Silk Scarves Collection",
          reason: "Aligns with your silk fabric preference and could complement your accessory business line",
          confidence: 0.76,
          category: "accessories",
          priceRange: "$45-85",
          tags: ["silk", "designer", "collection"]
        }
      ];
      
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: mockRecommendations });
      setIsLoading(false);
    }, 2500);
  };

  const addRecommendedToCart = (productName: string) => {
    // In a real app, this would find the actual product
    // For demo, we'll use a similar product from our catalog
    const similarProduct = allProducts.find(p => 
      p.name.toLowerCase().includes(productName.toLowerCase().split(' ')[0]) ||
      p.category === 'raw-materials'
    ) || allProducts[0];
    
    dispatch({ 
      type: 'ADD_TO_CART', 
      payload: { product: similarProduct, quantity: similarProduct.moq } 
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'raw-materials': return 'default';
      case 'finished-goods': return 'secondary';
      case 'accessories': return 'accent';
      default: return 'secondary';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'success';
    if (confidence >= 0.8) return 'warning';
    return 'secondary';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Sparkles className="w-8 h-8 mr-3 text-secondary" />
            AI Recommendations
          </h1>
          <p className="text-muted-foreground">
            Personalized product suggestions powered by machine learning
          </p>
        </div>
        <Button
          variant="outline"
          onClick={generateRecommendations}
          disabled={isLoading}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          {isLoading ? 'Generating...' : 'Refresh AI Picks'}
        </Button>
      </div>

      {/* AI Info Card */}
      <Card className="bg-gradient-to-r from-secondary/10 via-primary/10 to-accent/10 border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-full flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Powered by Advanced AI</h3>
              <p className="text-sm text-muted-foreground">
                Our recommendations engine analyzes your purchase history, browsing patterns, and market trends to suggest products that align with your business needs.
              </p>
            </div>
            <Badge variant="secondary" className="px-3 py-1">
              <Zap className="w-3 h-3 mr-1" />
              Smart Match
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <div className="text-center space-y-4">
            <RefreshCw className="w-12 h-12 animate-spin text-primary mx-auto" />
            <div>
              <h3 className="text-lg font-semibold">Generating AI Recommendations</h3>
              <p className="text-muted-foreground">Analyzing your preferences and market trends...</p>
            </div>
          </div>
        </div>
      ) : state.recommendations.length > 0 ? (
        <div className="grid gap-6">
          {state.recommendations.map((rec: any, index: number) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{rec.productName}</CardTitle>
                    <div className="flex items-center space-x-2 mb-3">
                      <Badge variant={getCategoryColor(rec.category)}>
                        {rec.category?.replace('-', ' ') || 'Product'}
                      </Badge>
                      <Badge variant={getConfidenceColor(rec.confidence)}>
                        <Star className="w-3 h-3 mr-1" />
                        {Math.round(rec.confidence * 100)}% Match
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {rec.priceRange}
                      </span>
                    </div>
                    <CardDescription className="text-sm leading-relaxed">
                      {rec.reason}
                    </CardDescription>
                  </div>
                  <div className="ml-4 text-right">
                    <div className="text-2xl font-bold text-primary">
                      {Math.round(rec.confidence * 100)}%
                    </div>
                    <div className="text-xs text-muted-foreground">Confidence</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {rec.tags?.map((tag: string, tagIndex: number) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => addRecommendedToCart(rec.productName)}
                      className="flex-1"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewChange('menu')}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Browse Similar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Sparkles className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Recommendations Yet</h3>
          <p className="text-muted-foreground mb-6">
            Make some purchases to help our AI understand your preferences
          </p>
          <div className="flex space-x-4 justify-center">
            <Button variant="default" onClick={generateRecommendations}>
              <Brain className="w-4 h-4 mr-2" />
              Generate AI Picks
            </Button>
            <Button variant="outline" onClick={() => onViewChange('menu')}>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Browse Products
            </Button>
          </div>
        </div>
      )}

      {/* Recommendation Stats */}
      {state.recommendations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">High Confidence</p>
                  <p className="text-2xl font-bold text-success">
                    {state.recommendations.filter((r: any) => r.confidence >= 0.9).length}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Confidence</p>
                  <p className="text-2xl font-bold text-primary">
                    {Math.round(state.recommendations.reduce((sum: number, r: any) => sum + r.confidence, 0) / state.recommendations.length * 100)}%
                  </p>
                </div>
                <Brain className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Suggestions</p>
                  <p className="text-2xl font-bold text-secondary">{state.recommendations.length}</p>
                </div>
                <Sparkles className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Recommendations;