// src/features/posts/postSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface Post {
  title: string;
  content: string;
}

interface PostState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: PostState = {
  loading: false,
  success: false,
  error: null,
};

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (post: Post) => {
    const response = await axios.post('/api/posts', post);
    return response.data;
  }
);

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    resetStatus: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPost.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPost.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create post';
      });
  },
});

export const { resetStatus } = postSlice.actions;
export default postSlice.reducer;
