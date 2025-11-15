'use client';

/**
 * Add to Cart Button Component
 * Client Component for interactivity
 */
export function AddToCartButton({ productName }: { productName: string }) {
  return (
    /* Accessibility Fix: Explicit button type and descriptive ARIA label */
    <button
      type="button"
      className="btn-add-to-cart-large"
      aria-label={`Add ${productName} to shopping cart`}
      onClick={() => {
        // Placeholder for future cart functionality
        alert(`Added ${productName} to cart!`);
      }}
    >
      Add to Cart
    </button>
  );
}
