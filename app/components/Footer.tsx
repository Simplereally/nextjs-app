import type { ReactNode } from 'react';

/**
 * Footer component for the application
 * Server Component - static footer content
 */
export function Footer(): ReactNode {
  // Accessibility: Use current year dynamically
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <p className="footer-text">
          © {currentYear} Premium Skincare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
