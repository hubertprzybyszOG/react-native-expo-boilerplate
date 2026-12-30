import { ReactElement } from 'react';
import { ReactTestRenderer, act, create } from 'react-test-renderer';

export const render = async (element: ReactElement) => {
  let renderer: ReactTestRenderer | undefined;

  await act(async () => {
    renderer = create(element);
  });

  if (!renderer) {
    throw new Error('Component was not rendered');
  }

  return renderer;
};

export const getRenderedText = (renderer: ReactTestRenderer) =>
  JSON.stringify(renderer.toJSON());
