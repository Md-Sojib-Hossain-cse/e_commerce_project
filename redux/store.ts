import { configureStore, combineReducers } from "@reduxjs/toolkit"
import { persistReducer, persistStore } from "redux-persist"
import storage from "redux-persist/lib/storage"

import authReducer from "./features/auth/authSlice"
import userReducer from "./features/user/userSlice"
import cartReducer from "./features/cart/cartSlice"
import categoryReducer from "./features/category/categorySlice"
import { baseApi } from "./api/baseApi"

const persistedCartReducer = persistReducer(
  {
    key: "guest-cart",
    storage,
    whitelist: ["guestItems"],
  },
  cartReducer
)

const rootReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  cart: persistedCartReducer,
  category: categoryReducer,
  [baseApi.reducerPath]: baseApi.reducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
          "persist/FLUSH",
          "persist/PAUSE",
          "persist/PURGE",
        ],
      },
    }).concat(baseApi.middleware),
})

export const persistor = persistStore(store)

// Types
export type RootState = ReturnType<typeof rootReducer>
export type AppDispatch = typeof store.dispatch
