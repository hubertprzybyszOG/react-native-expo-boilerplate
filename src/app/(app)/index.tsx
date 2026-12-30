import React, { Fragment } from 'react';
import { appActions } from '@/modules/app/actions';
import { THEME_MODE } from '@/modules/app/constants';
import { appSelectors } from '@/modules/app/selectors';
import { AppState } from '@/modules/app/slice.types';
import { useAppDispatch, useAppSelector } from '@/modules/app/store';
import { useGetTodosQuery } from '@/modules/todo/services/api';
import { Button, Divider, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(appSelectors.getThemeMode);
  const oppositeMode =
    mode === THEME_MODE.dark ? THEME_MODE.light : THEME_MODE.dark;

  const { data: todosData } = useGetTodosQuery();

  const changeThemeMode = (mode: AppState['themeMode']) => {
    dispatch(appActions.changeThemeMode(mode));
  };

  const todos = todosData?.map(todo => (
    <Fragment key={todo.id}>
      {!todo.completed && <Text>{todo.title}</Text>}
      <Divider />
    </Fragment>
  ));

  return (
    <SafeAreaView>
      <Text>HomeScreen</Text>
      <Button onPress={() => changeThemeMode(oppositeMode)}>
        Change theme mode to {oppositeMode}
      </Button>
      {todos}
    </SafeAreaView>
  );
};

export default HomeScreen;
