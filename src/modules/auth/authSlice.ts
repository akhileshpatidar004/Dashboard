import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: {
    id: '1',
    name: 'Akhilesh',
    email: 'akhilesh@example.com',
  },
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;