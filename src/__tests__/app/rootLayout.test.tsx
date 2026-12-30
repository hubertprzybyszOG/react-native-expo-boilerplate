import React from 'react';
import Root from '@/app/_layout';
import { render } from '@/testUtils/render';
import { lightTheme } from '@/theme';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual(
    '@react-native-async-storage/async-storage/jest/async-storage-mock',
  ),
);

jest.mock('expo-router', () => {
  const Stack = function MockStack({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return children;
  };
  Stack.Screen = function MockScreen() {
    return null;
  };

  return { Stack };
});

describe('Root', () => {
  it('renders the navigation stack with the light theme by default', async () => {
    const renderer = await render(<Root />);

    expect(renderer.root.findByType(PaperProvider).props.theme).toBe(
      lightTheme,
    );
    expect(renderer.root.findAllByType(Stack.Screen)).toHaveLength(2);
  });
});
