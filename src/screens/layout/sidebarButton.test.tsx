import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { SidebarButton } from './sidebarButton';
import { describe, it, expect, vi } from 'vitest';

describe('SidebarButton', () => {
  it('renders without crashing', () => {
    const { container } = render(<SidebarButton show={false} onClick={() => { }} />);
    expect(container).not.toBeNull();
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(<SidebarButton show={false} onClick={onClick} />);
    fireEvent.click(container.firstChild as Element);
    expect(onClick).toHaveBeenCalled();
  });

  it('shows the correct styles when show is true', () => {
    render(<SidebarButton show={true} onClick={() => { }} />);
    const bar1 = screen.getByTestId('bar1');
    const bar3 = screen.getByTestId('bar3');

    expect(bar1).toHaveStyle('transform: rotate(45deg) translate(6px,5px) scaleX(1.43)');
    expect(bar3).toHaveStyle('transform: rotate(-45deg) translate(6px,-6px) scaleX(1.43)');
  });

  it('shows the correct styles when show is false', () => {
    render(<SidebarButton show={false} onClick={() => { }} />);
    const bar1 = screen.getByTestId('bar1');
    const bar3 = screen.getByTestId('bar3');

    expect(bar1).toHaveStyle('transform: none');
    expect(bar3).toHaveStyle('transform: none');
  });
});
