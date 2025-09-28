import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import ProductCard from './ProductCard';
import { 
  Search, 
  Filter, 
  ArrowUp, 
  ChevronLeft, 
  ChevronRight,
  Grid3X3,
  List
} from 'lucide-react';

const ProductListing: React.FC = () => {
  const { state, dispatch, getProducts } = useApp();
  const products = getProducts();

  const handleSearchChange = (value: string) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: value });
  };

  const handleCategoryChange = (value: string) => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: value });
  };

  const handlePageChange = (page: number) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: page });
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'raw-materials', label: 'Raw Materials' },
    { value: 'finished-goods', label: 'Finished Goods' },
    { value: 'accessories', label: 'Accessories' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Product Catalog</h1>
          <p className="text-muted-foreground">
            Browse our extensive collection of fashion products and raw materials
          </p>
        </div>
        <Badge variant="secondary" className="self-start lg:self-center">
          Page {state.currentPage} of 2
        </Badge>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search products, categories, or tags..."
            value={state.searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={state.selectedCategory} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-full md:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {products.length} products found
          {state.searchTerm && ` for "${state.searchTerm}"`}
          {state.selectedCategory !== 'all' && ` in ${state.selectedCategory.replace('-', ' ')}`}
        </p>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No products found</h3>
            <p>Try adjusting your search terms or filters</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => {
              handleSearchChange('');
              handleCategoryChange('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between border-t pt-6">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(1)}
            disabled={state.currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Page 1
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(2)}
            disabled={state.currentPage === 2}
          >
            Page 2
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          {/* Page Numbers */}
          <div className="flex space-x-1">
            {[1, 2].map((page) => (
              <Button
                key={page}
                variant={state.currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => handlePageChange(page)}
                className="w-10"
              >
                {page}
              </Button>
            ))}
          </div>

          {/* Jump to Top Button */}
          {state.currentPage === 2 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="ml-4"
            >
              <ArrowUp className="w-4 h-4 mr-1" />
              Top
            </Button>
          )}
        </div>
      </div>

      {/* Back to Page 1 Button (when on page 2) */}
      {state.currentPage === 2 && (
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => handlePageChange(1)}
            className="px-8"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Page 1
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductListing;