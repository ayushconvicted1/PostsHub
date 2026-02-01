import AsyncStorage from '@react-native-async-storage/async-storage';
import { Post } from '../types';

const STORAGE_KEYS = {
  POSTS: '@PostHub:posts',
  LAST_UPDATED: '@PostHub:lastUpdated',
};

export const savePosts = async (posts: Post[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    await AsyncStorage.setItem(STORAGE_KEYS.LAST_UPDATED, Date.now().toString());
  } catch (error) {
    console.error('Error saving posts:', error);
  }
};

export const loadPosts = async (): Promise<Post[]> => {
  try {
    const postsJson = await AsyncStorage.getItem(STORAGE_KEYS.POSTS);
    if (postsJson) {
      return JSON.parse(postsJson);
    }
  } catch (error) {
    console.error('Error loading posts:', error);
  }
  return [];
};

export const getLastUpdatedTime = async (): Promise<number | null> => {
  try {
    const timestamp = await AsyncStorage.getItem(STORAGE_KEYS.LAST_UPDATED);
    if (timestamp) {
      return parseInt(timestamp, 10);
    }
  } catch (error) {
    console.error('Error getting last updated time:', error);
  }
  return null;
};

export const clearStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([STORAGE_KEYS.POSTS, STORAGE_KEYS.LAST_UPDATED]);
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
};
