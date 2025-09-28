import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useApp } from '@/context/AppContext';
import { Product } from '@/types';
import { allProducts } from '@/data/products';
import { 
  ShoppingCart, 
  Package, 
  Ruler, 
  Building2, 
  Tags, 
  Calculator,
  Heart,
  HeartOff,
  X
} from 'lucide-react';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { state, dispatch } = useApp();
  const [quantity, setQuantity] = useState(product.moq);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const isFollowed = state.followedProducts.includes(product.id);
  const totalPrice = product.price * quantity;

  // Get related products from same category
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const handleQuantityChange = (value: string) => {
    const num = parseInt(value) || product.moq;
    setQuantity(Math.max(product.moq, num));
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    
    setTimeout(() => {
      dispatch({ 
        type: 'ADD_TO_CART', 
        payload: { product, quantity } 
      });
      setIsAddingToCart(false);
      onClose();
    }, 500);
  };

  const handleFollowToggle = () => {
    if (isFollowed) {
      dispatch({ type: 'UNFOLLOW_PRODUCT', payload: product.id });
    } else {
      dispatch({ type: 'FOLLOW_PRODUCT', payload: product.id });
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'raw-materials': return 'bg-primary text-primary-foreground';
      case 'finished-goods': return 'bg-secondary text-secondary-foreground';
      case 'accessories': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{product.name}</DialogTitle>
        </DialogHeader>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                onClick={handleFollowToggle}
              >
                {isFollowed ? (
                  <Heart className="w-5 h-5 text-red-500 fill-current" />
                ) : (
                  <HeartOff className="w-5 h-5" />
                )}
              </Button>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3">
                    {relatedProducts.map((relatedProduct) => (
                      <div
                        key={relatedProduct.id}
                        className="cursor-pointer group"
                        onClick={() => window.location.reload()} // Simplified for demo
                      >
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-20 object-cover rounded-md group-hover:scale-105 transition-transform"
                        />
                        <p className="text-xs mt-1 line-clamp-2">{relatedProduct.name}</p>
                        <p className="text-xs text-primary font-semibold">${relatedProduct.price}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Badge className={getCategoryColor(product.category)}>
                  {product.category.replace('-', ' ')}
                </Badge>
                <Badge variant="outline">{product.subcategory}</Badge>
                {product.featured && (
                  <Badge variant="warning">Featured</Badge>
                )}
              </div>

              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Supplier</p>
                  <p className="text-sm text-muted-foreground">{product.supplier}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Package className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Stock</p>
                  <p className="text-sm text-muted-foreground">{product.stock} units</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Ruler className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Dimensions</p>
                  <p className="text-sm text-muted-foreground">
                    {product.dimensions.length} x {product.dimensions.breadth} {product.dimensions.unit}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Calculator className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">MOQ</p>
                  <p className="text-sm text-muted-foreground">{product.moq} units</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center space-x-2">
              <Tags className="w-4 h-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-1">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <Card className="bg-primary-light/30">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">Unit Price</span>
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Quantity (Min: {product.moq})</label>
                    <Input
                      type="number"
                      min={product.moq}
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => handleQuantityChange(e.target.value)}
                      className="text-center"
                    />
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex items-center justify-between text-lg font-semibold">
                      <span>Total Price</span>
                      <span className="text-primary">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                variant="hero"
                size="lg"
                onClick={handleAddToCart}
                disabled={product.stock === 0 || isAddingToCart}
                className="w-full"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {isAddingToCart ? 'Adding to Cart...' : `Add ${quantity} Units to Cart`}
              </Button>

              {product.stock === 0 && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleFollowToggle}
                  className="w-full"
                >
                  {isFollowed ? (
                    <>
                      <HeartOff className="w-5 h-5 mr-2" />
                      Unfollow Product
                    </>
                  ) : (
                    <>
                      <Heart className="w-5 h-5 mr-2" />
                      Follow for Restock Alerts
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;