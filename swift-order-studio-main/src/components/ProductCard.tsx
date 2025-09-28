import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { Product } from '@/types';
import { 
  ShoppingCart, 
  Eye, 
  Heart, 
  HeartOff, 
  Package, 
  Ruler,
  Star
} from 'lucide-react';
import ProductModal from './ProductModal';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const isFollowed = state.followedProducts.includes(product.id);
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAddingToCart(true);
    
    // Simulate API call
    setTimeout(() => {
      dispatch({ 
        type: 'ADD_TO_CART', 
        payload: { product, quantity: product.moq } 
      });
      setIsAddingToCart(false);
    }, 500);
  };

  const handleFollowToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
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
    <>
      <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-0 shadow-md hover:scale-[1.02] bg-white/80 backdrop-blur-sm">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            onClick={() => setShowModal(true)}
            loading="lazy"
          />
          
          {/* Overlay badges */}
          <div className="absolute top-3 left-3 space-y-2">
            <Badge className={getCategoryColor(product.category)}>
              {product.category.replace('-', ' ')}
            </Badge>
            {product.featured && (
              <Badge variant="warning" className="bg-warning text-warning-foreground">
                <Star className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>

          {/* Follow button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-white/90 hover:bg-white"
            onClick={handleFollowToggle}
          >
            {isFollowed ? (
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            ) : (
              <HeartOff className="w-4 h-4" />
            )}
          </Button>

          {/* Stock status */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="destructive" className="text-lg px-4 py-2">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">{product.supplier}</p>
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-muted-foreground">
                <Ruler className="w-4 h-4 mr-1" />
                {product.dimensions.length} x {product.dimensions.breadth} {product.dimensions.unit}
              </div>
              <div className="flex items-center text-muted-foreground">
                <Package className="w-4 h-4 mr-1" />
                Stock: {product.stock}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">
                  ${product.price}
                </span>
                <span className="text-sm text-muted-foreground">per unit</span>
              </div>
              <div className="text-sm text-muted-foreground">
                MOQ: {product.moq} units (${(product.price * product.moq).toFixed(2)})
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowModal(true)}
            className="flex-1"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAddingToCart}
            className="flex-1"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isAddingToCart ? 'Adding...' : `Add ${product.moq}`}
          </Button>
        </CardFooter>
      </Card>

      <ProductModal
        product={product}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

export default ProductCard;