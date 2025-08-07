import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Post, Comment } from '../../types';
import { axiosInstance } from '../../utils/axios';
import { RootState } from '../index';

export interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  hasMore: true,
  page: 1,
};

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.token;
    const response = await axiosInstance.get('/api/posts', {
      params: { page: 1, size: 10 },
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  }
);

export const loadMorePosts = createAsyncThunk(
  'posts/loadMorePosts',
  async (_, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth.token;
    const currentPage = state.posts.page || 1;
    const response = await axiosInstance.get('/api/posts', {
      params: { page: currentPage + 1, size: 10 },
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  }
);

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    likePost: (state, action: { payload: number }) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.likes = [...post.likes, post.author.id];
      }
    },
    commentOnPost: (state, action: { payload: { postId: number; content: string } }) => {
      const post = state.posts.find(p => p.id === action.payload.postId) as Post;
      if (post) {
        const newComment: Comment = {
          id: Date.now(),
          content: action.payload.content,
          author: post.author,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        post.comments = [...(post.comments || []), newComment];
      }
    },
    sharePost: (state, action: { payload: number }) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.shares = (post.shares || 0) + 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.content;
        state.hasMore = action.payload.totalPages > 1;
        state.page = 1;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      })
      .addCase(loadMorePosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadMorePosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = [...state.posts, ...action.payload.content];
        state.hasMore = action.payload.totalPages > state.page + 1;
        state.page += 1;
      })
      .addCase(loadMorePosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load more posts';
      });
  },
});

export const { likePost, commentOnPost, sharePost } = postSlice.actions;
export default postSlice.reducer;
