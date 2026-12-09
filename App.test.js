import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the navigation bar', () => {
  render(<App />);
  expect(screen.getByText(/PHQ-9 Test/i)).toBeInTheDocument();
});
