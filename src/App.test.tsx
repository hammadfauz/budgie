import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the Budgie shell', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Budgie' })).toBeInTheDocument();
    expect(screen.getByText('Personal budgeting for fun and profit')).toBeInTheDocument();
  });

  it('directly reaches the isolated demo at /demo', () => {
    window.history.pushState({}, '', '/demo');

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Budgie demo' })).toBeInTheDocument();
    expect(screen.getByText('Grocery market')).toBeInTheDocument();
    expect(screen.queryByText('Personal budgeting for fun and profit')).not.toBeInTheDocument();
  });

  it('loads the isolated demo at the installed base path with a trailing slash', () => {
    window.history.pushState({}, '', '/budgie/demo/');

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Budgie demo' })).toBeInTheDocument();
  });

  it('keeps the installed start URL on the Budgie shell', () => {
    window.history.pushState({}, '', '/budgie/');

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Budgie' })).toBeInTheDocument();
  });
});
