import { Product } from '../types';
import { fashionProducts } from './fashion';
import { luxuryProducts } from './luxury';
import { homeProducts } from './home';
import { beautyProducts } from './beauty';

export const allProducts: Product[] = [
  ...fashionProducts,
  ...luxuryProducts,
  ...homeProducts,
  ...beautyProducts,
];

export const featuredProducts = allProducts.filter(p => p.featured);

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find(p => p.id === id);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return allProducts.find(p => p.slug === slug);
};

export const getProductsByCategory = (category: string): Product[] => {
  return allProducts.filter(p => p.category === category);
};

export const getProductsBySubcategory = (subcategory: string): Product[] => {
  return allProducts.filter(p => p.subcategory === subcategory);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return allProducts.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export { fashionProducts, luxuryProducts, homeProducts, beautyProducts };
