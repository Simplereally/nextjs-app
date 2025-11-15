import { describe, it, expect } from 'vitest';
import { products, getProductById, getAllProductIds } from '@/app/lib/products';

describe('Product Data Library', () => {
  describe('products array', () => {
    it('contains 4 products', () => {
      expect(products).toHaveLength(4);
    });

    it('all products have required properties', () => {
      products.forEach((product) => {
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('description');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('icon');
      });
    });

    it('all product ids are unique', () => {
      const ids = products.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('all product names are non-empty strings', () => {
      products.forEach((product) => {
        expect(typeof product.name).toBe('string');
        expect(product.name.length).toBeGreaterThan(0);
      });
    });

    it('all product prices are properly formatted', () => {
      products.forEach((product) => {
        expect(product.price).toMatch(/^\$\d+\.\d{2}$/);
      });
    });

    it('contains expected products', () => {
      const productNames = products.map(p => p.name);
      expect(productNames).toContain('Hydrating Serum');
      expect(productNames).toContain('Vitamin C Brightening Cream');
      expect(productNames).toContain('Gentle Cleansing Foam');
      expect(productNames).toContain('Night Repair Complex');
    });
  });

  describe('getProductById', () => {
    it('returns product details for valid id', () => {
      const product = getProductById('1');
      expect(product).toBeDefined();
      expect(product?.id).toBe('1');
      expect(product?.name).toBe('Hydrating Serum');
    });

    it('returns undefined for invalid id', () => {
      const product = getProductById('999');
      expect(product).toBeUndefined();
    });

    it('returned product has extended details', () => {
      const product = getProductById('2');
      expect(product).toHaveProperty('longDescription');
      expect(product).toHaveProperty('ingredients');
      expect(product).toHaveProperty('benefits');
      expect(product).toHaveProperty('howToUse');
      expect(product).toHaveProperty('size');
    });

    it('ingredients is an array of strings', () => {
      const product = getProductById('1');
      expect(Array.isArray(product?.ingredients)).toBe(true);
      expect(product?.ingredients.length).toBeGreaterThan(0);
      product?.ingredients.forEach((ingredient) => {
        expect(typeof ingredient).toBe('string');
      });
    });

    it('benefits is an array of strings', () => {
      const product = getProductById('3');
      expect(Array.isArray(product?.benefits)).toBe(true);
      expect(product?.benefits.length).toBeGreaterThan(0);
      product?.benefits.forEach((benefit) => {
        expect(typeof benefit).toBe('string');
      });
    });
  });

  describe('getAllProductIds', () => {
    it('returns an array of all product ids', () => {
      const ids = getAllProductIds();
      expect(Array.isArray(ids)).toBe(true);
      expect(ids.length).toBe(4);
    });

    it('returns ids as strings', () => {
      const ids = getAllProductIds();
      ids.forEach((id) => {
        expect(typeof id).toBe('string');
      });
    });

    it('includes all expected product ids', () => {
      const ids = getAllProductIds();
      expect(ids).toContain('1');
      expect(ids).toContain('2');
      expect(ids).toContain('3');
      expect(ids).toContain('4');
    });

    it('matches the number of products in main products array', () => {
      const ids = getAllProductIds();
      expect(ids.length).toBe(products.length);
    });
  });

  describe('Product Data Integrity', () => {
    it('all products in array have corresponding detailed entries', () => {
      products.forEach((product) => {
        const details = getProductById(product.id);
        expect(details).toBeDefined();
        expect(details?.id).toBe(product.id);
        expect(details?.name).toBe(product.name);
      });
    });

    it('basic and detailed product data match', () => {
      products.forEach((product) => {
        const details = getProductById(product.id);
        expect(details?.name).toBe(product.name);
        expect(details?.description).toBe(product.description);
        expect(details?.price).toBe(product.price);
        expect(details?.icon).toBe(product.icon);
      });
    });
  });
});
