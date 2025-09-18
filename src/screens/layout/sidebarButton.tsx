import * as React from 'react';

export const SidebarButton = ({ show, onClick }: { show: boolean, onClick: () => void }) => {
  return (<div className='sidebar-button' style={{
    display: 'flex',
    flexDirection: 'column',
    width: '30px',
    height: '30px',
    justifyContent: 'space-around',
    cursor: 'pointer',
  }} onClick={onClick}>
    <div style={{
      height: '3px',
      background: '#fff',
      transform: show
        ? 'rotate(45deg) translate(6px,5px) scaleX(1.43)'
        : '',
    }}></div>
    {!show && <div style={{
      height: '3px',
      background: '#fff',
    }}></div>}
    <div style={{
      height: '3px',
      background: '#fff',
      transform: show
        ? 'rotate(-45deg) translate(6px,-6px) scaleX(1.43)'
        : '',
    }}></div>
  </div>);
};