import Link from 'next/link';

/**
 * Not Found page for invalid product IDs
 */
export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '2rem',
      padding: '2rem',
      textAlign: 'center',
      background: 'linear-gradient(to bottom, #fdfbf7 0%, #ffffff 100%)',
    }}>
      <h1 style={{
        fontSize: '4rem',
        margin: 0,
        color: '#2c3e50',
      }}>
        404
      </h1>
      <h2 style={{
        fontSize: '2rem',
        margin: 0,
        color: '#5a6c7d',
      }}>
        Product Not Found
      </h2>
      <p style={{
        fontSize: '1.125rem',
        color: '#7f8c8d',
        maxWidth: '500px',
      }}>
        Sorry, we couldn&apos;t find the product you&apos;re looking for. It may have been removed or is no longer available.
      </p>
      <Link
        href="/"
        style={{
          padding: '1rem 2rem',
          fontSize: '1.125rem',
          fontWeight: 600,
          background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(231, 76, 60, 0.3)',
          transition: 'all 0.3s ease',
        }}
      >
        Return to Products
      </Link>
    </div>
  );
}
