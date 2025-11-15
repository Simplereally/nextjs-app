import type { Benefit } from '@/app/types/benefit.types';

/**
 * Benefits data for the skincare application
 */
export const benefits: Benefit[] = [
  {
    id: '1',
    title: 'Natural Ingredients',
    description: 'Formulated with plant-based extracts and organic compounds, free from harsh chemicals and parabens.',
    icon: '🌿'
  },
  {
    id: '2',
    title: 'Dermatologist Tested',
    description: 'Clinically proven formulas tested by leading dermatologists for safety and efficacy.',
    icon: '🔬'
  },
  {
    id: '3',
    title: 'Cruelty Free',
    description: 'Never tested on animals. Certified cruelty-free and vegan-friendly products.',
    icon: '🐰'
  },
  {
    id: '4',
    title: 'Sustainable Packaging',
    description: 'Eco-conscious packaging made from recyclable materials to protect our planet.',
    icon: '♻️'
  }
];
