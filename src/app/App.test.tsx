import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';

describe('App routing', () => {
  it('renders the landing page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /learn korean with a calm daily rhythm/i })).toBeInTheDocument();
  });

  it('renders the daily lesson route', () => {
    render(
      <MemoryRouter initialEntries={['/learn']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /practice one real-life korean moment/i })).toBeInTheDocument();
    expect(screen.getByText('Ordering at a cafe')).toBeInTheDocument();
  });
});
