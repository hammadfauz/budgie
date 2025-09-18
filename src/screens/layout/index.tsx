import * as React from 'react';
import { useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { FloatingActionButton } from '../../components/floatingActionButton';
import { getUrl } from '../../utils/getUrl';
import { Header } from './header';
import { Footer } from './footer';

export const Layout: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    let path = localStorage.getItem('ghPath');
    if (path) {
      localStorage.removeItem('ghPath');
      navigate(getUrl('/'), { replace: true });
    }
  }, []);
  const styles = {
    layout: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr auto',
      height: '100vh',
    },
    content: {
      padding: '20px',
      overflow: 'scroll',
    },
  };

  return (
    <div style={styles.layout}>
      <Header />
      <main style={styles.content}>
        <Outlet />
      </main>
      <Footer />
      <Link to='/transaction/add'>
        <FloatingActionButton>+</FloatingActionButton>
      </Link>
    </div>
  );
};