import * as React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { SideBar } from './sidebar';
import { describe, it, expect } from 'vitest';

describe('SideBar', () => {
  it('renders without crashing', () => {
    const { container } = render(<SideBar />);
    expect(container).not.toBeNull();
  });

  it('does not show children by default', () => {
    const { queryByText } = render(<SideBar><div>Child</div></SideBar>);
    expect(queryByText('Child')).toBeNull();
  });

  it('shows children when the button is clicked', () => {
    const { container, getByText } = render(<SideBar><div>Child</div></SideBar>);
    fireEvent.click(container.firstChild as Element);
    expect(getByText('Child')).not.toBeNull();
  });

  it('hides children when the button is clicked twice', () => {
    const { container, queryByText } = render(<SideBar><div>Child</div></SideBar>);
    fireEvent.click(container.firstChild as Element);
    fireEvent.click(container.firstChild as Element);
    expect(queryByText('Child')).toBeNull();
  });

  it('hides children when the menu container is clicked', () => {
    const { container, queryByText, getByText } = render(<SideBar><div>Child</div></SideBar>);
    fireEvent.click(container.firstChild as Element);
    fireEvent.click(getByText('Child'));
    expect(queryByText('Child')).toBeNull();
  });
});