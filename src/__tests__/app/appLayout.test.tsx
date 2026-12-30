import React from 'react';
import AppLayout from '@/app/(app)/_layout';
import { render } from '@/testUtils/render';
import { Stack } from 'expo-router';

jest.mock('expo-router', () => ({
  Redirect: () => null,
  Stack: () => null,
}));

describe('AppLayout', () => {
  it('renders the stack without headers', async () => {
    const renderer = await render(<AppLayout />);

    expect(renderer.root.findByType(Stack).props.screenOptions).toEqual({
      headerShown: false,
    });
  });
});
