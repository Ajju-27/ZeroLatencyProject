import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/context/AppContext';
import { 
  CreditCard, 
  Smartphone, 
  DollarSign, 
  Shield, 
  CheckCircle,
  Clock,
  Building,
  Calendar
} from 'lucide-react';

interface PaymentProps {
  onViewChange: (view: string) => void;
}

const Payment: React.FC<PaymentProps> = ({ onViewChange }) => {
  const { state, dispatch, getCartTotal, getCartCount } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  
  const cartTotal = getCartTotal();
  const discountedTotal = cartTotal * 0.95; // 5% bulk discount
  const lifetimeSpent = state.orders.reduce((sum, order) => sum + order.total, 0);

  const processPayment = async (method: string) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const newOrder = {
        id: `order_${Date.now()}`,
        userId: state.user?.id || 'demo_user',
        items: [...state.cart],
        total: discountedTotal,
        status: 'confirmed' as const,
        createdAt: new Date()
      };
      
      dispatch({ type: 'ADD_ORDER', payload: newOrder });
      dispatch({ type: 'CLEAR_CART' });
      setPaymentComplete(true);
      setIsProcessing(false);
    }, 3000);
  };

  if (paymentComplete) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6 py-12">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-success mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground">
            Your order has been confirmed and will be processed within 2-3 business days.
          </p>
        </div>
        <Card className="text-left">
          <CardContent className="p-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Order Total</span>
                <span className="font-semibold">${discountedTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Items</span>
                <span>{getCartCount()} units</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <Badge variant="success">Confirmed</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex space-x-4 justify-center">
          <Button variant="default" onClick={() => onViewChange('orders')}>
            View Orders
          </Button>
          <Button variant="outline" onClick={() => onViewChange('menu')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Payment & Checkout</h1>
        <p className="text-muted-foreground">Complete your bulk order securely</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Payment Methods */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="credit-card" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="credit-card">
                <CreditCard className="w-4 h-4 mr-2" />
                Credit
              </TabsTrigger>
              <TabsTrigger value="debit-card">
                <CreditCard className="w-4 h-4 mr-2" />
                Debit
              </TabsTrigger>
              <TabsTrigger value="phone-pay">
                <Smartphone className="w-4 h-4 mr-2" />
                Phone Pay
              </TabsTrigger>
              <TabsTrigger value="google-pay">
                <Smartphone className="w-4 h-4 mr-2" />
                Google Pay
              </TabsTrigger>
            </TabsList>

            {/* Credit Card */}
            <TabsContent value="credit-card">
              <Card>
                <CardHeader>
                  <CardTitle>Credit Card Payment</CardTitle>
                  <CardDescription>
                    Secure payment processing with 256-bit SSL encryption
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-sm font-medium">Card Number</label>
                      <Input placeholder="1234 5678 9012 3456" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Expiry Date</label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">CVV</label>
                      <Input placeholder="123" />
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm font-medium">Cardholder Name</label>
                      <Input placeholder="John Doe" />
                    </div>
                  </div>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => processPayment('credit-card')}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        Pay ${discountedTotal.toFixed(2)}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Debit Card */}
            <TabsContent value="debit-card">
              <Card>
                <CardHeader>
                  <CardTitle>Debit Card Payment</CardTitle>
                  <CardDescription>
                    Direct bank account payment
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-sm font-medium">Card Number</label>
                      <Input placeholder="1234 5678 9012 3456" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Expiry Date</label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">PIN</label>
                      <Input type="password" placeholder="****" />
                    </div>
                  </div>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => processPayment('debit-card')}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay ${discountedTotal.toFixed(2)}`}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Phone Pay */}
            <TabsContent value="phone-pay">
              <Card>
                <CardHeader>
                  <CardTitle>Phone Pay</CardTitle>
                  <CardDescription>
                    Quick payment using your mobile number
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Mobile Number</label>
                    <Input placeholder="+1 (555) 123-4567" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">UPI PIN</label>
                    <Input type="password" placeholder="Enter UPI PIN" />
                  </div>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => processPayment('phone-pay')}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay ${discountedTotal.toFixed(2)}`}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Google Pay */}
            <TabsContent value="google-pay">
              <Card>
                <CardHeader>
                  <CardTitle>Google Pay</CardTitle>
                  <CardDescription>
                    Pay securely with your Google account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Smartphone className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground mb-6">
                      Click below to continue with Google Pay
                    </p>
                  </div>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => processPayment('google-pay')}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay ${discountedTotal.toFixed(2)} with Google Pay`}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Order Summary & User Stats */}
        <div className="space-y-6">
          {/* User Stats */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="w-5 h-5 mr-2" />
                Account Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total Lifetime Spent</span>
                  <span className="font-semibold text-primary">${lifetimeSpent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Previous Orders</span>
                  <span className="font-semibold">{state.orders.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Account Status</span>
                  <Badge variant="success">Verified Business</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal ({getCartCount()} items)</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Bulk Discount (5%)</span>
                  <span className="text-success">-${(cartTotal * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax</span>
                  <span>Included</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${discountedTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
                <p>• Business terms: NET 30</p>
                <p>• Processing time: 2-3 business days</p>
                <p>• Shipping: 5-7 business days</p>
                <p>• All payments are secure and encrypted</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Payment;