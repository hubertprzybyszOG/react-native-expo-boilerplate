import React from 'react';
import HomeScreen from '@/app/(app)/index';
import { store } from '@/modules/app/store';
import { useGetTodosQuery } from '@/modules/todo/services/api';
import { getRenderedText, render } from '@/testUtils/render';
import { Provider } from 'react-redux';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual(
    '@react-native-async-storage/async-storage/jest/async-storage-mock',
  ),
);

jest.mock(
  'react-native-safe-area-context',
  () => jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

jest.mock('@/modules/todo/services/api', () => ({
  useGetTodosQuery: jest.fn(),
}));

describe('HomeScreen', () => {
  it('renders only the titles of uncompleted todos', async () => {
    jest.mocked(useGetTodosQuery).mockReturnValue({
      data: [
        { userId: 1, id: 1, title: 'Open todo', completed: false },
        { userId: 1, id: 2, title: 'Done todo', completed: true },
      ],
      refetch: jest.fn(),
    });

    const renderer = await render(
      <Provider store={store}>
        <HomeScreen />
      </Provider>,
    );

    expect(getRenderedText(renderer)).toContain('Open todo');
    expect(getRenderedText(renderer)).not.toContain('Done todo');
  });
});
