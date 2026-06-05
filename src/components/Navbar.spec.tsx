import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import Navbar from './Navbar';
import { TitleProvider } from '../lib/title-context';
import * as dataAccess from '../lib/data-access-products';

describe('Navbar', () => {
  it('renders the promo banner', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const banner = screen.getByTestId('promo-banner');
    expect(banner.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Free shipping on all orders over $50! Shop now and save.'
    );
  });

  it('renders the title fetched from the API', async () => {
    vi.spyOn(dataAccess, 'getTitle').mockResolvedValue('Polymart');

    render(
      <MemoryRouter>
        <TitleProvider>
          <Navbar />
        </TitleProvider>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByTestId('navbar-title').textContent).toBe('Polymart')
    );
  });

  it('falls back to the default title when rendered without a provider', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByTestId('navbar-title').textContent).toBe('PolyShopping');
  });
});
