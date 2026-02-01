import { useEffect, useRef, useCallback } from 'react';
import { AppState as RNAppState, AppStateStatus } from 'react-native';
import { useAppDispatch } from '../store/hooks';
import { setAppStatus } from '../store/slices/appSlice';
import { savePosts } from '../utils/storage';
import { Post } from '../types';

export const useAppState = (posts: Post[]) => {
  const dispatch = useAppDispatch();
  const appState = useRef(RNAppState.currentState);
  const postsRef = useRef(posts);

  useEffect(() => {
    postsRef.current = posts;
  }, [posts]);

  const handleAppStateChange = useCallback((nextAppState: AppStateStatus) => {
    if (nextAppState === 'background' || nextAppState === 'inactive') {
      dispatch(setAppStatus(nextAppState));
      if (postsRef.current.length > 0) {
        savePosts(postsRef.current);
      }
    } else if (nextAppState === 'active') {
      dispatch(setAppStatus('active'));
    }
    appState.current = nextAppState;
  }, [dispatch]);

  useEffect(() => {
    const subscription = RNAppState.addEventListener('change', handleAppStateChange);
    return () => {
      subscription.remove();
    };
  }, [handleAppStateChange]);
};
