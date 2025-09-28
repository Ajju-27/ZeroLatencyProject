import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';

interface CartProps {
  onViewChange: (view: string) => void;
}

const Cart: React.FC<CartProps> = ({ onViewChange }) => {
  const { state, dispatch, getCartTotal, getCartCount } = useApp();
  
  const updateQuantity = (productId: string, newQuantity: number) => {
    const item = state.cart.find(item => item.product.id === productId);
    if (item && newQuantity >= item.product.moq) {
      dispatch({ 
        type: 'UPDATE_CART_QUANTITY', 
        payload: { productId, quantity: newQuantity } 
      });
    }
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const proceedToCheckout = () => {
    onViewChange('payment');
  };

  const cartTotal = getCartTotal();
  const cartCount = getCartCount();

  if (state.cart.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-muted-foreground">Your cart is currently empty</p>
        </div>

        <div className="text-center py-12">
          <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
          <p className="text-muted-foreground mb-6">
            Start browsing our products to add items to your cart
          </p>
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => onViewChange('menu')}
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-muted-foreground">
            {cartCount} items in your cart
          </p>
        </div>
        <Badge variant="secondary" className="text-sm px-3 py-1">
          Bulk Orders Only
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {state.cart.map((item) => {
            const { product, quantity } = item;
            const itemTotal = product.price * quantity;

            return (
              <Card key={product.id} className="shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.supplier}</p>
                        <Badge className="mt-1">
                          {product.category.replace('-', ' ')}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          Unit Price: <span className="font-medium">${product.price}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          MOQ: {product.moq} units
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            disabled={quantity <= product.moq}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <Input
                            type="number"
                            value={quantity}
                            onChange={(e) => updateQuantity(product.id, parseInt(e.target.value) || product.moq)}
                            className="w-20 text-center"
                            min={product.moq}
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            disabled={quantity >= product.stock}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        {/* Item Total and Remove */}
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-lg font-semibold text-primary">
                              ${itemTotal.toFixed(2)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {quantity} units
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="icon"
                            onClick={() => removeFromCart(product.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card className="shadow-lg sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal ({cartCount} items)</span>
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
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${(cartTotal * 0.95).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full"
                  onClick={proceedToCheckout}
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Proceed to Checkout
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={() => onViewChange('menu')}
                >
                  Continue Shopping
                </Button>
              </div>

              {/* Order Notes */}
              <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
                <p>• All orders include bulk discount (5%)</p>
                <p>• Free shipping on orders over $500</p>
                <p>• MOQ requirements apply to all items</p>
                <p>• Business terms: NET 30</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Cart;