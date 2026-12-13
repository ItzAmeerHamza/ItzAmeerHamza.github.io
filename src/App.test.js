import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || (() => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  window.IntersectionObserver = class { observe() {} disconnect() {} };
  window.HTMLCanvasElement.prototype.getContext = () => null;
});

test('renders the hero and every career node', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getAllByText("A'sTechware").length).toBeGreaterThan(0);
  expect(screen.getAllByText('Mslm').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Oppz AI').length).toBeGreaterThan(0);
  expect(screen.getByText('Skills, as an attention map.')).toBeInTheDocument();
});
