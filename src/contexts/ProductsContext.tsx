import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: string;
  location: string;
  address?: string;
  price?: string;
  description: string;
  phone: string;
  sellerId: string;
  sellerName: string;
  images: string[];
  coordinates?: { lat: number; lng: number };
  createdAt: string;
  status: 'active' | 'sold' | 'expired';
}

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'status'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductsBySeller: (sellerId: string) => Product[];
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductsProvider');
  }
  return context;
};

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Initialize with empty products array - no sample products
    console.log('ProductsContext: Initializing with empty products array');
    const existingProducts = localStorage.getItem('products');
    if (existingProducts) {
      setProducts(JSON.parse(existingProducts));
    }
  }, []);

  useEffect(() => {
    // Save products to localStorage whenever products change
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'status'>) => {
    const newProduct: Product = {
      ...productData,
      id: `PR${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const getProductsBySeller = (sellerId: string) => {
    return products.filter(product => product.sellerId === sellerId);
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductsBySeller
  };

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};
