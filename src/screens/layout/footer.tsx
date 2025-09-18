import * as React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: '#f8f8f8',
      padding: '10px',
      display: 'flex',
      justifyContent: 'space-around',
      borderTop: '1px solid #ddd',
    },
    nav: {
      textDecoration: 'none',
    },
  };
  return (
    <footer style={styles.footer}>
      <Link style={styles.nav} to='/accounts'>
        📒 Accounts
      </Link>
      <Link style={styles.nav} to='/transactions'>
        📄 Transactions
      </Link>
    </footer>
  );
};
