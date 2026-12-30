import React from 'react';
import LoginScreen from '@/app/login';
import { getRenderedText, render } from '@/testUtils/render';

describe('LoginScreen', () => {
  it('renders the screen name', async () => {
    const renderer = await render(<LoginScreen />);

    expect(getRenderedText(renderer)).toContain('LoginScreen');
  });
});
