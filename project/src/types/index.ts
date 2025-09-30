export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  description: string;
  specifications: {
    material: string;
    color: string;
    size: string;
    power: string;
    warranty: string;
  };
  inStock: boolean;
  isPopular: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}