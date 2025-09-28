import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ShoppingBag, Users, TrendingUp } from 'lucide-react';

interface AuthProps {
  onLogin: (userId: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      const userId = `user_${Date.now()}`;
      onLogin(userId);
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin('demo_user_retail_buyer');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-background to-secondary-light flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Brand Section */}
        <div className="text-center lg:text-left space-y-6">
          <div className="space-y-4">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              B2B Fashion Marketplace
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Zero Latency
            </h1>
            <p className="text-xl text-muted-foreground max-w-md mx-auto lg:mx-0">
              Your premium B2B fashion marketplace for bulk orders, personalized recommendations, and real-time inventory management.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center p-4 rounded-xl bg-primary-light/50">
              <ShoppingBag className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">Bulk Orders</div>
              <div className="text-xs text-muted-foreground">MOQ 50+ units</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-secondary-light/50">
              <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-2" />
              <div className="text-sm font-medium">AI Insights</div>
              <div className="text-xs text-muted-foreground">Smart recommendations</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-accent-light/50">
              <Users className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-sm font-medium">B2B Network</div>
              <div className="text-xs text-muted-foreground">Verified suppliers</div>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <Card className="w-full max-w-md mx-auto shadow-xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
            <CardDescription>
              Access your B2B fashion marketplace account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Business Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="buyer@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                />
              </div>
              
              <Button 
                type="submit" 
                variant="hero" 
                size="lg" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing In...
                  </>
                ) : (
                  'Sign In to Marketplace'
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-muted"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              size="lg" 
              className="w-full"
              onClick={handleDemoLogin}
              disabled={isLoading}
            >
              Try Demo Account
            </Button>

            <div className="text-center text-xs text-muted-foreground">
              <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;