import * as React from 'react';
import { useState } from 'react';
import { SidebarButton } from './sidebarButton';

export const SideBar = ({ children }: { children?: React.ReactElement }) => {
  const [show, setShow] = useState(false);
  const styles = {
    menuContainer: {
      position: 'absolute' as 'absolute',
      right: '0px',
      bottom: '20px',
      top: '44px',
      background: '#333',
      padding: '10px',
    },
  };
  return (<>
    <SidebarButton show={show} onClick={() => setShow(!show)} />
    {show && <div onClick={() => setShow(!show)} style={styles.menuContainer}>{children}</div>}
  </>);
};
