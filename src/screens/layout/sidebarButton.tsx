import React from 'react';

export const SidebarButton = ({ show, onClick }: { show: boolean, onClick: () => void }) => {
  const styles = {
    main: {
      display: 'flex',
      flexDirection: 'column' as 'column',
      width: '30px',
      height: '30px',
      justifyContent: 'space-around',
      cursor: 'pointer',
    },
    bar1: {
      height: '3px',
      background: '#fff',
      transform: show
        ? 'rotate(45deg) translate(6px,5px) scaleX(1.43)'
        : 'none',
    },
    bar2: {
      height: '3px',
      background: '#fff',
    },
    bar3: {
      height: '3px',
      background: '#fff',
      transform: show
        ? 'rotate(-45deg) translate(6px,-6px) scaleX(1.43)'
        : 'none',
    },
  };
  return (<div className='sidebar-button' style={styles.main} onClick={onClick}>
    <div data-testid='bar1' style={styles.bar1}></div>
    {!show && <div data-testid='bar2' style={styles.bar2}></div>}
    <div data-testid='bar3' style={styles.bar3}></div>
  </div>);
};
