import React, { useEffect } from 'react';
import { appActions } from '@/modules/app/actions';
import { THEME_MODE } from '@/modules/app/constants';
import { appSelectors } from '@/modules/app/selectors';
import { store, useAppDispatch, useAppSelector } from '@/modules/app/store';
import { darkTheme, lightTheme } from '@/theme';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { Provider } from 'react-redux';

const Root = () => {
  return (
    <Provider store={store}>
      <AppWithStore />
    </Provider>
  );
};

const AppWithStore = () => {
  const dispatch = useAppDispatch();
  const isDarkMode =
    useAppSelector(appSelectors.getThemeMode) === THEME_MODE.dark;

  useEffect(() => {
    dispatch(appActions.restoreThemeMode());
  }, [dispatch]);

  return (
    <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <Stack>
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
    </PaperProvider>
  );
};

export default Root;
