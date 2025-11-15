import type { ReactNode } from 'react';

/**
 * Star rating component for displaying ratings
 */
export function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    /* Accessibility: Proper ARIA role and label for rating display */
    <div 
      className="star-rating" 
      role="img"
      aria-label={`Rating: ${rating} out of 5 stars`}
    >
      {[...Array(5)].map((_, index) => (
        <span 
          key={index} 
          className={index < rating ? 'star-filled' : 'star-empty'}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}
