import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState } from '../../types';

const initialState: AppState = {
  appStatus: 'active',
  lastActiveTime: null,
  isHydrated: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setAppStatus: (state, action: PayloadAction<'active' | 'background' | 'inactive'>) => {
      state.appStatus = action.payload;
      if (action.payload === 'background') {
        state.lastActiveTime = Date.now();
      }
    },
    setHydrated: (state, action: PayloadAction<boolean>) => {
      state.isHydrated = action.payload;
    },
  },
});

export const { setAppStatus, setHydrated } = appSlice.actions;
export default appSlice.reducer;
