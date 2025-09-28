export interface Product {
  id: string;
  name: string;
  category: 'raw-materials' | 'finished-goods' | 'accessories';
  subcategory: string;
  price: number;
  moq: number;
  stock: number;
  image: string;
  description: string;
  dimensions: {
    length: number;
    breadth: number;
    unit: string;
  };
  supplier: string;
  tags: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  company: string;
  totalSpent: number;
  orders: Order[];
  followedProducts: string[];
}

export interface Recommendation {
  productName: string;
  reason: string;
  confidence: number;
}