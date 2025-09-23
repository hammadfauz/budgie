import * as React from 'react';
import { render } from '@testing-library/react';
import { Layout } from './index';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';

vi.mock('../../components/floatingActionButton', () => ({
  FloatingActionButton: ({ children }: any) => (<div data-testid='fab'>{children}</div>),
}));
vi.mock('../../utils/getUrl', () => ({
  getUrl: vi.fn().mockImplementation((s) => s),
}));

describe('Layout', () => {
  it('renders without crashing', () => {
    const { container } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Layout /></BrowserRouter>);
    expect(container).not.toBeNull();
  });

  it('renders the header', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Layout /></BrowserRouter>);
    expect(getByText('Budgie')).not.toBeNull();
  });

  it('renders the footer', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Layout /></BrowserRouter>);
    expect(getByText('📒 Accounts')).not.toBeNull();
  });

  it('renders the floating action button', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Layout /></BrowserRouter>);
    expect(getByText('+')).not.toBeNull();
  });

  it('removes ghPath from localStorage and navigates to root', () => {
    localStorage.setItem('ghPath', '/some-path');
    render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Layout /></BrowserRouter>);
    expect(localStorage.getItem('ghPath')).toBeNull();
  });
});
