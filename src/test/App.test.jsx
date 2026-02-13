import { render, screen } from '@testing-library/react';
import App from '..//App';

test('Base app renders', () => {
  render(<App />);
  
  const heading = screen.getAllByText(/Home/i);
  
  expect(heading.length > 0 );
});