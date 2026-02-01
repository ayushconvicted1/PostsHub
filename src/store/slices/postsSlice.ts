import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PostsState, Post, Comment } from '../../types';
import { fetchPosts, fetchPostById, fetchCommentsByPostId } from '../../api/apiService';
import { savePosts, loadPosts } from '../../utils/storage';

const initialState: PostsState = {
  posts: [],
  cachedPosts: [],
  currentPost: null,
  comments: [],
  loading: false,
  refreshing: false,
  loadingMore: false,
  error: null,
  page: 1,
  hasMore: true,
  searchQuery: '',
  searchResults: [],
};

export const loadCachedPosts = createAsyncThunk(
  'posts/loadCached',
  async () => {
    const cachedPosts = await loadPosts();
    return cachedPosts;
  }
);

export const getPosts = createAsyncThunk(
  'posts/getPosts',
  async (_, { getState, rejectWithValue }) => {
    try {
      const posts = await fetchPosts(1);
      await savePosts(posts);
      return posts;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const getMorePosts = createAsyncThunk(
  'posts/getMorePosts',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { posts: PostsState };
      const nextPage = state.posts.page + 1;
      const posts = await fetchPosts(nextPage);
      
      if (posts.length > 0) {
        const allPosts = [...state.posts.posts, ...posts];
        await savePosts(allPosts);
      }
      
      return posts;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const getPostDetails = createAsyncThunk(
  'posts/getPostDetails',
  async (postId: number, { rejectWithValue }) => {
    try {
      const [post, comments] = await Promise.all([
        fetchPostById(postId),
        fetchCommentsByPostId(postId),
      ]);
      return { post, comments };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      if (action.payload.trim() === '') {
        state.searchResults = [];
      } else {
        const query = action.payload.toLowerCase();
        state.searchResults = state.posts.filter(
          post =>
            post.title.toLowerCase().includes(query) ||
            post.body.toLowerCase().includes(query)
        );
      }
    },
    clearCurrentPost: (state) => {
      state.currentPost = null;
      state.comments = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCachedPosts.fulfilled, (state, action) => {
        state.cachedPosts = action.payload;
        if (state.posts.length === 0 && action.payload.length > 0) {
          state.posts = action.payload;
          state.page = Math.ceil(action.payload.length / 10);
        }
      })
      .addCase(getPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.posts = action.payload;
        state.page = 1;
        state.hasMore = action.payload.length >= 10;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
      })
      .addCase(getMorePosts.pending, (state) => {
        state.loadingMore = true;
      })
      .addCase(getMorePosts.fulfilled, (state, action) => {
        state.loadingMore = false;
        state.posts = [...state.posts, ...action.payload];
        state.page += 1;
        state.hasMore = action.payload.length >= 10;
      })
      .addCase(getMorePosts.rejected, (state, action) => {
        state.loadingMore = false;
        state.error = action.payload as string;
      })
      .addCase(getPostDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPostDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPost = action.payload.post;
        state.comments = action.payload.comments;
      })
      .addCase(getPostDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchQuery, clearCurrentPost, clearError } = postsSlice.actions;
export default postsSlice.reducer;
