export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Comment {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface PostsState {
  posts: Post[];
  cachedPosts: Post[];
  currentPost: Post | null;
  comments: Comment[];
  loading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  searchQuery: string;
  searchResults: Post[];
}

export interface AppState {
  appStatus: 'active' | 'background' | 'inactive';
  lastActiveTime: number | null;
  isHydrated: boolean;
}

export type RootStackParamList = {
  Home: undefined;
  PostDetail: { postId: number };
  Search: undefined;
};
