import * as React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Header } from './header';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';

vi.mock('../../utils/getUrl', () => ({
  getUrl: vi.fn().mockImplementation((s) => s),
}));

describe('Header', () => {
  it('renders without crashing', () => {
    const { container } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Header /></BrowserRouter>);
    expect(container).not.toBeNull();
  });

  it('renders the logo', () => {
    const { getByAltText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Header /></BrowserRouter>);
    expect(getByAltText('Budgie logo')).not.toBeNull();
  });

  it('renders the title', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Header /></BrowserRouter>);
    expect(getByText('Budgie')).not.toBeNull();
  });

  it('renders the sidebar', () => {
    const { container, getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Header /></BrowserRouter>);
    fireEvent.click(container.querySelector('.sidebar-button') as Element);
    expect(getByText('Accounts')).not.toBeNull();
  });
});
