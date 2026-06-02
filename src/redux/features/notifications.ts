import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Notification } from "@/types";
import type { RootState } from "../store";

type NotificationsState = {
  items: Notification[];
  loading: boolean;
};

const initialState: NotificationsState = {
  items: [],
  loading: true,
};

export const fetchNotifications = createAsyncThunk<Notification[]>(
  "notifications/fetch",
  async () => {
    const res = await fetch("/api/notifications");
    return res.json();
  },
);

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    markAsRead(state, action: PayloadAction<string>) {
      const target = state.items.find((item) => item.id === action.payload);
      if (target) {
        target.read = true;
      }
    },
    markAllAsRead(state) {
      for (const item of state.items) {
        item.read = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchNotifications.fulfilled, (state, action) => {
      state.items = action.payload;
      state.loading = false;
    });
  },
});

export const { markAsRead, markAllAsRead } = notificationsSlice.actions;

export const selectNotificationItems = (state: RootState) =>
  state.notifications.items;
export const selectNotificationsLoading = (state: RootState) =>
  state.notifications.loading;
export const selectUnreadCount = (state: RootState) =>
  state.notifications.items.filter((item) => !item.read).length;

export default notificationsSlice.reducer;
