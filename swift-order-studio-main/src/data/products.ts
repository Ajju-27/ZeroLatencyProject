import { Product } from '@/types';

// Import product images
import cottonFabricTeal from '@/assets/cotton-fabric-teal.jpg';
import silkFabricBlue from '@/assets/silk-fabric-blue.jpg';
import basicTshirtWhite from '@/assets/basic-tshirt-white.jpg';
import businessBlazerBlack from '@/assets/business-blazer-black.jpg';
import leatherHandbagBrown from '@/assets/leather-handbag-brown.jpg';
import jewelrySetSilver from '@/assets/jewelry-set-silver.jpg';
import denimJeansBlue from '@/assets/denim-jeans-blue.jpg';
import buttonsZippersCollection from '@/assets/buttons-zippers-collection.jpg';
import cashmereScarf from '@/assets/cashmere-scarf-purple.jpg';

export const productsPage1: Product[] = [
  {
    id: 'cotton-fabric-teal-001',
    name: 'Premium Cotton Fabric - Teal',
    category: 'raw-materials',
    subcategory: 'Fabrics',
    price: 12.99,
    moq: 50,
    stock: 500,
    image: cottonFabricTeal,
    description: 'High-quality 100% cotton fabric in vibrant teal color. Perfect for creating comfortable everyday wear, casual shirts, and summer collections.',
    dimensions: { length: 150, breadth: 110, unit: 'cm' },
    supplier: 'Premium Textiles Co.',
    tags: ['cotton', 'teal', 'summer', 'breathable', 'eco-friendly'],
    featured: true
  },
  {
    id: 'silk-fabric-blue-002',
    name: 'Luxury Silk Fabric - Electric Blue',
    category: 'raw-materials',
    subcategory: 'Fabrics',
    price: 45.99,
    moq: 50,
    stock: 200,
    image: silkFabricBlue,
    description: 'Exquisite 100% mulberry silk in stunning electric blue. Ideal for high-end fashion pieces, evening wear, and luxury accessories.',
    dimensions: { length: 140, breadth: 100, unit: 'cm' },
    supplier: 'Elite Silk Mills',
    tags: ['silk', 'luxury', 'blue', 'formal', 'premium'],
    featured: true
  },
  {
    id: 'basic-tshirt-white-003',
    name: 'Basic White T-Shirt',
    category: 'finished-goods',
    subcategory: 'Apparel',
    price: 8.50,
    moq: 50,
    stock: 1000,
    image: basicTshirtWhite,
    description: 'Classic white cotton t-shirt with comfortable fit. Perfect for retail, promotional items, or custom printing. Available in multiple sizes.',
    dimensions: { length: 72, breadth: 52, unit: 'cm' },
    supplier: 'Basic Apparel Ltd.',
    tags: ['t-shirt', 'white', 'cotton', 'basic', 'unisex']
  },
  {
    id: 'business-blazer-black-004',
    name: 'Professional Black Blazer',
    category: 'finished-goods',
    subcategory: 'Formal Wear',
    price: 89.99,
    moq: 50,
    stock: 150,
    image: businessBlazerBlack,
    description: 'Sophisticated black blazer perfect for business and formal occasions. Tailored fit with premium construction and attention to detail.',
    dimensions: { length: 75, breadth: 55, unit: 'cm' },
    supplier: 'Executive Fashion House',
    tags: ['blazer', 'black', 'formal', 'business', 'professional']
  },
  {
    id: 'leather-handbag-brown-005',
    name: 'Premium Leather Handbag - Brown',
    category: 'accessories',
    subcategory: 'Bags',
    price: 125.00,
    moq: 50,
    stock: 80,
    image: leatherHandbagBrown,
    description: 'Elegant brown leather handbag crafted from genuine leather. Features multiple compartments and durable construction for everyday use.',
    dimensions: { length: 35, breadth: 25, unit: 'cm' },
    supplier: 'Luxury Leather Goods',
    tags: ['leather', 'handbag', 'brown', 'premium', 'accessories']
  },
  {
    id: 'jewelry-set-silver-006',
    name: 'Silver Jewelry Set',
    category: 'accessories',
    subcategory: 'Jewelry',
    price: 78.99,
    moq: 50,
    stock: 120,
    image: jewelrySetSilver,
    description: 'Elegant silver jewelry set including necklace and matching earrings. Perfect for retail or special occasions collection.',
    dimensions: { length: 45, breadth: 2, unit: 'cm' },
    supplier: 'Silver Elegance Co.',
    tags: ['jewelry', 'silver', 'set', 'elegant', 'accessories']
  },
  {
    id: 'denim-jeans-blue-007',
    name: 'Premium Denim Jeans - Dark Blue',
    category: 'finished-goods',
    subcategory: 'Apparel',
    price: 42.50,
    moq: 50,
    stock: 300,
    image: denimJeansBlue,
    description: 'High-quality denim jeans in classic dark blue wash. Comfortable fit with reinforced stitching and premium hardware.',
    dimensions: { length: 106, breadth: 38, unit: 'cm' },
    supplier: 'Denim Masters Inc.',
    tags: ['denim', 'jeans', 'blue', 'classic', 'durable']
  },
  {
    id: 'buttons-zippers-008',
    name: 'Professional Buttons & Zippers Collection',
    category: 'raw-materials',
    subcategory: 'Notions',
    price: 15.99,
    moq: 50,
    stock: 400,
    image: buttonsZippersCollection,
    description: 'Comprehensive collection of professional-grade buttons and zippers. Essential for garment manufacturing and alterations.',
    dimensions: { length: 20, breadth: 15, unit: 'cm' },
    supplier: 'Notions Supply Pro',
    tags: ['buttons', 'zippers', 'notions', 'professional', 'manufacturing']
  },
  {
    id: 'cashmere-scarf-purple-009',
    name: 'Luxury Cashmere Scarf - Purple',
    category: 'accessories',
    subcategory: 'Scarves',
    price: 165.00,
    moq: 50,
    stock: 60,
    image: cashmereScarf,
    description: 'Luxurious cashmere scarf in vibrant purple. Ultra-soft and warm, perfect for premium accessory collections.',
    dimensions: { length: 180, breadth: 35, unit: 'cm' },
    supplier: 'Cashmere Luxe',
    tags: ['cashmere', 'scarf', 'purple', 'luxury', 'winter'],
    featured: true
  }
];

export const productsPage2: Product[] = [
  {
    id: 'wool-fabric-gray-010',
    name: 'Premium Wool Fabric - Charcoal Gray',
    category: 'raw-materials',
    subcategory: 'Fabrics',
    price: 35.99,
    moq: 50,
    stock: 250,
    image: cottonFabricTeal, // Placeholder - would be unique in real app
    description: 'High-grade wool fabric in sophisticated charcoal gray. Perfect for winter collections, coats, and formal wear.',
    dimensions: { length: 160, breadth: 120, unit: 'cm' },
    supplier: 'Wool Masters Ltd.',
    tags: ['wool', 'gray', 'winter', 'formal', 'premium']
  },
  {
    id: 'polo-shirt-navy-011',
    name: 'Classic Polo Shirt - Navy Blue',
    category: 'finished-goods',
    subcategory: 'Apparel',
    price: 18.75,
    moq: 50,
    stock: 800,
    image: basicTshirtWhite, // Placeholder
    description: 'Classic navy blue polo shirt with premium cotton pique construction. Ideal for corporate wear and casual collections.',
    dimensions: { length: 70, breadth: 50, unit: 'cm' },
    supplier: 'Corporate Apparel Co.',
    tags: ['polo', 'navy', 'corporate', 'cotton', 'classic']
  },
  {
    id: 'leather-belt-black-012',
    name: 'Executive Leather Belt - Black',
    category: 'accessories',
    subcategory: 'Belts',
    price: 45.99,
    moq: 50,
    stock: 200,
    image: leatherHandbagBrown, // Placeholder
    description: 'Professional black leather belt with brushed silver buckle. Perfect for business and formal wear collections.',
    dimensions: { length: 110, breadth: 3.5, unit: 'cm' },
    supplier: 'Executive Accessories',
    tags: ['belt', 'leather', 'black', 'executive', 'formal']
  },
  {
    id: 'chiffon-fabric-pink-013',
    name: 'Elegant Chiffon Fabric - Blush Pink',
    category: 'raw-materials',
    subcategory: 'Fabrics',
    price: 22.50,
    moq: 50,
    stock: 180,
    image: silkFabricBlue, // Placeholder
    description: 'Delicate chiffon fabric in romantic blush pink. Perfect for evening wear, scarves, and flowing garments.',
    dimensions: { length: 145, breadth: 115, unit: 'cm' },
    supplier: 'Romantic Fabrics Inc.',
    tags: ['chiffon', 'pink', 'evening', 'delicate', 'flowing']
  },
  {
    id: 'watch-collection-014',
    name: 'Professional Watch Collection',
    category: 'accessories',
    subcategory: 'Watches',
    price: 95.00,
    moq: 50,
    stock: 100,
    image: jewelrySetSilver, // Placeholder
    description: 'Sophisticated watch collection featuring multiple styles. Perfect for professional and business accessory lines.',
    dimensions: { length: 24, breadth: 4, unit: 'cm' },
    supplier: 'Timepiece Pro',
    tags: ['watch', 'professional', 'collection', 'business', 'accessories']
  },
  {
    id: 'dress-shirt-white-015',
    name: 'Premium Dress Shirt - White',
    category: 'finished-goods',
    subcategory: 'Formal Wear',
    price: 32.99,
    moq: 50,
    stock: 400,
    image: businessBlazerBlack, // Placeholder
    description: 'Classic white dress shirt with premium cotton construction. Essential for formal and business wear collections.',
    dimensions: { length: 78, breadth: 54, unit: 'cm' },
    supplier: 'Formal Wear Elite',
    tags: ['dress-shirt', 'white', 'formal', 'cotton', 'business']
  },
  {
    id: 'thread-collection-016',
    name: 'Professional Thread Collection',
    category: 'raw-materials',
    subcategory: 'Notions',
    price: 28.99,
    moq: 50,
    stock: 600,
    image: buttonsZippersCollection, // Placeholder
    description: 'Comprehensive collection of high-quality threads in various colors. Essential for garment manufacturing.',
    dimensions: { length: 15, breadth: 12, unit: 'cm' },
    supplier: 'Thread Masters Co.',
    tags: ['thread', 'collection', 'manufacturing', 'quality', 'essential']
  },
  {
    id: 'sunglasses-collection-017',
    name: 'Designer Sunglasses Collection',
    category: 'accessories',
    subcategory: 'Eyewear',
    price: 68.50,
    moq: 50,
    stock: 150,
    image: cashmereScarf, // Placeholder
    description: 'Trendy sunglasses collection featuring multiple designer styles. Perfect for summer and fashion accessory lines.',
    dimensions: { length: 14, breadth: 5, unit: 'cm' },
    supplier: 'Fashion Eyewear Ltd.',
    tags: ['sunglasses', 'designer', 'fashion', 'summer', 'trendy']
  },
  {
    id: 'winter-coat-black-018',
    name: 'Premium Winter Coat - Black',
    category: 'finished-goods',
    subcategory: 'Outerwear',
    price: 156.00,
    moq: 50,
    stock: 75,
    image: businessBlazerBlack, // Placeholder
    description: 'Sophisticated black winter coat with insulation and water-resistant coating. Perfect for premium outerwear collections.',
    dimensions: { length: 95, breadth: 58, unit: 'cm' },
    supplier: 'Winter Fashion House',
    tags: ['coat', 'winter', 'black', 'premium', 'insulated'],
    featured: true
  }
];

export const allProducts = [...productsPage1, ...productsPage2];