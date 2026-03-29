import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio name', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /konika jain/i });
  expect(headingElement).toBeInTheDocument();
});
