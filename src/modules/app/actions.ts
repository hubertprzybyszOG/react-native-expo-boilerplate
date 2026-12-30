import { STORAGE_KEYS } from '@/constants/storage';
import { THEME_MODE } from '@/modules/app/constants';
import { appSliceActions } from '@/modules/app/slice';
import { AppState } from '@/modules/app/slice.types';
import type { AppDispatch } from '@/modules/app/store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const changeThemeMode = (themeMode: AppState['themeMode']) => {
  AsyncStorage.setItem(STORAGE_KEYS.themeMode, themeMode).catch(() => {
    console.error('Failed to save theme mode to storage');
  });

  return appSliceActions.setThemeMode(themeMode);
};

const restoreThemeMode = () => async (dispatch: AppDispatch) => {
  try {
    const themeMode = await AsyncStorage.getItem(STORAGE_KEYS.themeMode);

    if (themeMode === THEME_MODE.light || themeMode === THEME_MODE.dark) {
      dispatch(appSliceActions.setThemeMode(themeMode));
    }
  } catch {
    console.error('Failed to read theme mode from storage');
  }
};

export const appActions = {
  changeThemeMode,
  restoreThemeMode,
};
