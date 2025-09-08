import { configureStore } from '@reduxjs/toolkit';
import { AdminService } from '../RTK/service/adminservice';
import { UserService } from '../RTK/service/Userservice';
import { BookService } from '../RTK/service/Bookservice';
import { ImageUploadService } from '../RTK/service/Globleservice';
import authReducer from "./slice/authSlice";   // ✅ default import

export const store = configureStore({
  reducer: {
    auth: authReducer,  // ✅ use the reducer here

    [AdminService.reducerPath]: AdminService.reducer,
    [UserService.reducerPath]: UserService.reducer,
    [BookService.reducerPath]: BookService.reducer,
    [ImageUploadService.reducerPath]: ImageUploadService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      AdminService.middleware,
      UserService.middleware,
      BookService.middleware,
      ImageUploadService.middleware
    ),
});
