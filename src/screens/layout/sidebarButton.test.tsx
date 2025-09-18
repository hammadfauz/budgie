import * as React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { SidebarButton } from './sidebarButton';
import { describe, it, expect, vi } from 'vitest';

describe('SidebarButton', () => {
  it('renders without crashing', () => {
    const { container } = render(<SidebarButton show={false} onClick={() => {}} />);
    expect(container).not.toBeNull();
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    const { container } = render(<SidebarButton show={false} onClick={onClick} />);
    fireEvent.click(container.firstChild as Element);
    expect(onClick).toHaveBeenCalled();
  });

  it('shows the correct styles when show is true', () => {
    const { container } = render(<SidebarButton show={true} onClick={() => {}} />);
    const bar1 = container.querySelector('div > div:nth-child(1)');
    const bar3 = container.querySelector('div > div:nth-child(2)');
    expect(window.getComputedStyle(bar1 as Element).transform).toBe('rotate(45deg) translate(6px, 5px) scaleX(1.43)');
    expect(window.getComputedStyle(bar3 as Element).transform).toBe('rotate(-45deg) translate(6px, -6px) scaleX(1.43)');
  });

  it('shows the correct styles when show is false', () => {
    const { container } = render(<SidebarButton show={false} onClick={() => {}} />);
    const bar1 = container.querySelector('div > div:nth-child(1)');
    const bar3 = container.querySelector('div > div:nth-child(3)');
    expect(window.getComputedStyle(bar1 as Element).transform).toBe('none');
    expect(window.getComputedStyle(bar3 as Element).transform).toBe('none');
  });
});
