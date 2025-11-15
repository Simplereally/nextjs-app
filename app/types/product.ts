/**
 * Product data type for skincare products
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
}

/**
 * Extended product details with additional information
 */
export interface ProductDetails extends Product {
  longDescription: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  size: string;
}
