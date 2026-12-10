import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio owner name', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /Chu Duc Hai/i, level: 1 });
  expect(heading).toBeInTheDocument();
});
