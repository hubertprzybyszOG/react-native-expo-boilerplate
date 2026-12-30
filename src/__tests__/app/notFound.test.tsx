import React from 'react';
import NotFoundScreen from '@/app/+not-found';
import { getRenderedText, render } from '@/testUtils/render';
import { Link } from 'expo-router';

jest.mock('expo-router', () => ({
  Link: ({ children }: { children: React.ReactNode }) => children,
  Stack: { Screen: () => null },
}));

describe('NotFoundScreen', () => {
  it('renders the message with a link to the home screen', async () => {
    const renderer = await render(<NotFoundScreen />);

    expect(getRenderedText(renderer)).toContain('This screen does not exist.');
    expect(renderer.root.findByType(Link).props.href).toBe('/');
  });
});
