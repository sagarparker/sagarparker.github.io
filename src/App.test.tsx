import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

test('renders the hero heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    /Hi, I'm Sagar/i
  );
});

test('renders the main sections', () => {
  render(<App />);
  ['About', 'Work Experience', 'Skills', 'Certifications'].forEach((title) => {
    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
  });
});

describe('section links', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  test('every section has a link that updates the address bar', async () => {
    const { container } = render(<App />);
    const sections = container.querySelectorAll('header[id], section[id], footer[id]');
    for (const section of Array.from(sections)) {
      const hash = `#${section.id}`;
      const link = container.querySelector(`a[href="${hash}"]`);
      expect(link).toBeInTheDocument();
      fireEvent.click(link!);
      await waitFor(() => expect(window.location.hash).toBe(hash));
    }
  });

  test('opens a shared Writing link after the page renders', () => {
    window.history.replaceState(null, '', '/#writing');
    const original = HTMLElement.prototype.scrollIntoView;
    const scrollIntoView = jest.fn();
    HTMLElement.prototype.scrollIntoView = scrollIntoView;
    try {
      render(<App />);
      expect(scrollIntoView.mock.instances[0]).toBe(document.getElementById('writing'));
    } finally {
      HTMLElement.prototype.scrollIntoView = original;
    }
  });
});
