import * as React from 'react';
import { Link } from 'react-router-dom';
import { getUrl } from '../../utils/getUrl';
import { SideBar } from './sidebar';

export const Header = () => {
  const styles = {
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#333',
      color: '#fff',
      padding: '5px',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
    },
    img: {
      width: '30px',
      height: '30px',
      marginRight: '10px',
    },
    name: {
      fontSize: '1.1rem',
      lineHeight: '0.5rem',
    },
    sidebarLink: {
      textDecoration: 'none',
      color: 'inherit',
    },
  };
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <Link to='/'>
          <img src={getUrl('/icons/icon-512x512.png')}
            alt='Budgie logo'
            style={styles.img} />
        </Link>
        <h1 style={styles.name}>
          Budgie
        </h1>
      </div>
      <SideBar>
        <Link style={styles.sidebarLink} to='/accounts/'>
          Accounts
        </Link>
      </SideBar>
    </header>
  );
};
