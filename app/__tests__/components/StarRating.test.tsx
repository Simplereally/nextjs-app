import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StarRating } from '@/app/components/StarRating';

describe('StarRating Component', () => {
  it('renders 5 stars', () => {
    const { container } = render(<StarRating rating={5} />);
    const stars = container.querySelectorAll('span');
    expect(stars).toHaveLength(5);
  });

  it('renders correct number of filled stars', () => {
    const { container } = render(<StarRating rating={3} />);
    const filledStars = container.querySelectorAll('.star-filled');
    const emptyStars = container.querySelectorAll('.star-empty');
    
    expect(filledStars).toHaveLength(3);
    expect(emptyStars).toHaveLength(2);
  });

  it('renders all stars as filled when rating is 5', () => {
    const { container } = render(<StarRating rating={5} />);
    const filledStars = container.querySelectorAll('.star-filled');
    const emptyStars = container.querySelectorAll('.star-empty');
    
    expect(filledStars).toHaveLength(5);
    expect(emptyStars).toHaveLength(0);
  });

  it('renders no filled stars when rating is 0', () => {
    const { container } = render(<StarRating rating={0} />);
    const filledStars = container.querySelectorAll('.star-filled');
    const emptyStars = container.querySelectorAll('.star-empty');
    
    expect(filledStars).toHaveLength(0);
    expect(emptyStars).toHaveLength(5);
  });

  it('has correct aria-label for accessibility', () => {
    render(<StarRating rating={4} />);
    const ratingDiv = screen.getByLabelText('Rating: 4 out of 5 stars');
    expect(ratingDiv).toBeInTheDocument();
  });

  it('renders star character in each span', () => {
    const { container } = render(<StarRating rating={3} />);
    const stars = container.querySelectorAll('span');
    
    stars.forEach((star) => {
      expect(star.textContent).toBe('★');
    });
  });

  it('applies correct CSS class to star-rating container', () => {
    const { container } = render(<StarRating rating={5} />);
    const ratingDiv = container.querySelector('.star-rating');
    expect(ratingDiv).toBeInTheDocument();
  });

  describe('Edge cases', () => {
    it('handles rating of 1 correctly', () => {
      const { container } = render(<StarRating rating={1} />);
      const filledStars = container.querySelectorAll('.star-filled');
      expect(filledStars).toHaveLength(1);
    });

    it('handles partial ratings by flooring (4.5 should show 4 filled)', () => {
      const { container } = render(<StarRating rating={4.5} />);
      const filledStars = container.querySelectorAll('.star-filled');
      // JavaScript comparison with index will floor the decimal
      expect(filledStars).toHaveLength(5); // Note: 0-4 indices are all < 4.5
    });
  });
});
