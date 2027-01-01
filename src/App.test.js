import { render, screen } from '@testing-library/react';
import { ThemeProvider } from './common/ThemeContext';
import App from './App';

test('renders Jayesh Kushwaha portfolio hero', () => {
  render(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
  expect(screen.getByText(/Hi, I'm Jayesh/i)).toBeInTheDocument();
});
