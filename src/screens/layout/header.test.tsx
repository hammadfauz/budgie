import * as React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Header } from './header';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';

describe('Header', () => {
  it('renders without crashing', () => {
    const { container } = render(<BrowserRouter><Header /></BrowserRouter>);
    expect(container).not.toBeNull();
  });

  it('renders the logo', () => {
    const { getByAltText } = render(<BrowserRouter><Header /></BrowserRouter>);
    expect(getByAltText('Budgie logo')).not.toBeNull();
  });

  it('renders the title', () => {
    const { getByText } = render(<BrowserRouter><Header /></BrowserRouter>);
    expect(getByText('Budgie')).not.toBeNull();
  });

  it('renders the sidebar', () => {
    const { container, getByText } = render(<BrowserRouter><Header /></BrowserRouter>);
    fireEvent.click(container.querySelector('.sidebar-button') as Element);
    expect(getByText('Accounts')).not.toBeNull();
  });
});