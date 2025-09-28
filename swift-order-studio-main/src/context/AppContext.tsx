import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, CartItem, User, Order } from '@/types';
import { allProducts, productsPage1, productsPage2 } from '@/data/products';

interface AppState {
  user: User | null;
  cart: CartItem[];
  currentPage: number;
  searchTerm: string;
  selectedCategory: string;
  followedProducts: string[];
  orders: Order[];
  recommendations: any[];
}

type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CURRENT_PAGE'; payload: number }
  | { type: 'SET_SEARCH_TERM'; payload: string }
  | { type: 'SET_SELECTED_CATEGORY'; payload: string }
  | { type: 'FOLLOW_PRODUCT'; payload: string }
  | { type: 'UNFOLLOW_PRODUCT'; payload: string }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'SET_RECOMMENDATIONS'; payload: any[] };

const initialState: AppState = {
  user: null,
  cart: [],
  currentPage: 1,
  searchTerm: '',
  selectedCategory: 'all',
  followedProducts: [],
  orders: [],
  recommendations: []
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.product.id === action.payload.product.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.product.id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload.product, quantity: action.payload.quantity }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload)
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    
    case 'SET_SELECTED_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    
    case 'FOLLOW_PRODUCT':
      return {
        ...state,
        followedProducts: [...state.followedProducts, action.payload]
      };
    
    case 'UNFOLLOW_PRODUCT':
      return {
        ...state,
        followedProducts: state.followedProducts.filter(id => id !== action.payload)
      };
    
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      };
    
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload };
    
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  getProducts: () => Product[];
  getCartTotal: () => number;
  getCartCount: () => number;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const getProducts = (): Product[] => {
    let products = state.currentPage === 1 ? productsPage1 : productsPage2;
    
    if (state.searchTerm) {
      products = products.filter(product =>
        product.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(state.searchTerm.toLowerCase()))
      );
    }
    
    if (state.selectedCategory !== 'all') {
      products = products.filter(product => product.category === state.selectedCategory);
    }
    
    return products;
  };

  const getCartTotal = (): number => {
    return state.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartCount = (): number => {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <AppContext.Provider value={{ state, dispatch, getProducts, getCartTotal, getCartCount }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};