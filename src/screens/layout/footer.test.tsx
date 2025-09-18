import * as React from 'react';
import { render } from '@testing-library/react';
import { Footer } from './footer';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';

describe('Footer', () => {
  it('renders without crashing', () => {
    const { container } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Footer /></BrowserRouter>);
    expect(container).not.toBeNull();
  });

  it('renders the accounts link', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Footer /></BrowserRouter>);
    expect(getByText('📒 Accounts')).not.toBeNull();
  });

  it('renders the transactions link', () => {
    const { getByText } = render(<BrowserRouter future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}><Footer /></BrowserRouter>);
    expect(getByText('📄 Transactions')).not.toBeNull();
  });
});
