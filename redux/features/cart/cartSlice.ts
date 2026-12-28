import {
  createAsyncThunk,
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit"
import type { AppDispatch, RootState } from "@/redux/store"
import {
  cartApi,
  type AddCartItemRequest,
  type RemoteCart,
} from "./cartApi"

export interface TCartItem {
  productId: string
  cartItemId?: string
  variantId?: string
  name: string
  image?: string
  unitPrice: number
  quantity: number
  totalAmount: number
}

interface CartState {
  guestItems: TCartItem[]
  customerCart: RemoteCart | null
  isLoading: boolean
  operationStatus: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

type CartThunkConfig = {
  dispatch: AppDispatch
  state: RootState
  rejectValue: string
}

const initialState: CartState = {
  guestItems: [],
  customerCart: null,
  isLoading: false,
  operationStatus: "idle",
  error: null,
}

const emptyItems: TCartItem[] = []

function getErrorStatus(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "status" in error &&
    typeof error.status === "number"
  ) {
    return error.status
  }
  return null
}

function getErrorMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message
  }
  return "The cart request could not be completed."
}

const fetchCart = (dispatch: AppDispatch) =>
  dispatch(
    cartApi.endpoints.getMyCart.initiate(undefined, {
      subscribe: false,
      forceRefetch: true,
    })
  ).unwrap()

export const loadCustomerCart = createAsyncThunk<
  RemoteCart | null,
  { force?: boolean } | void,
  CartThunkConfig
>(
  "cart/loadCustomerCart",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      return await fetchCart(dispatch)
    } catch (error) {
      if (getErrorStatus(error) !== 404) {
        if (getErrorStatus(error) === 401) return null
        return rejectWithValue(getErrorMessage(error))
      }
    }

    try {
      return await dispatch(cartApi.endpoints.createCart.initiate()).unwrap()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  },
  {
    condition: (options, { getState }) =>
      Boolean(options && typeof options === "object" && options.force) ||
      !getState().cart.isLoading,
  }
)

export const addCustomerCartItem = createAsyncThunk<
  void,
  AddCartItemRequest,
  CartThunkConfig
>("cart/addCustomerCartItem", async (payload, { dispatch, rejectWithValue }) => {
  try {
    await dispatch(cartApi.endpoints.addCartItem.initiate(payload)).unwrap()
    await dispatch(loadCustomerCart({ force: true })).unwrap()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const addToCart = createAsyncThunk<
  TCartItem,
  Omit<TCartItem, "totalAmount">,
  CartThunkConfig
>(
  "cart/addToCart",
  async (item, { dispatch, getState, rejectWithValue }) => {
    if (getState().user.user?.role === "CUSTOMER") {
      if (!item.variantId) {
        return rejectWithValue(
          "This product is not connected to a backend variant yet."
        )
      }
      try {
        await dispatch(
          addCustomerCartItem({
            variantId: item.variantId,
            quantity: item.quantity,
          })
        ).unwrap()
        return { ...item, totalAmount: item.unitPrice * item.quantity }
      } catch (error) {
        return rejectWithValue(getErrorMessage(error))
      }
    }

    dispatch(cartSlice.actions.addGuestCartItem(item))
    return { ...item, totalAmount: item.unitPrice * item.quantity }
  }
)

export const updateCustomerCartItem = createAsyncThunk<
  void,
  { itemId: string; quantity: number },
  CartThunkConfig
>(
  "cart/updateCustomerCartItem",
  async ({ itemId, quantity }, { dispatch, rejectWithValue }) => {
    try {
      await dispatch(
        cartApi.endpoints.updateCartItem.initiate({
          id: itemId,
          body: { quantity },
        })
      ).unwrap()
      await dispatch(loadCustomerCart({ force: true })).unwrap()
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
    }
  }
)

export const removeCustomerCartItem = createAsyncThunk<
  void,
  string,
  CartThunkConfig
>("cart/removeCustomerCartItem", async (itemId, { dispatch, rejectWithValue }) => {
  try {
    await dispatch(cartApi.endpoints.removeCartItem.initiate(itemId)).unwrap()
    await dispatch(loadCustomerCart({ force: true })).unwrap()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

export const clearCustomerCart = createAsyncThunk<
  void,
  void,
  CartThunkConfig
>("cart/clearCustomerCart", async (_, { dispatch, getState, rejectWithValue }) => {
  const cartId = getState().cart.customerCart?.id
  if (!cartId) return rejectWithValue("Your cart is not available.")

  try {
    await dispatch(cartApi.endpoints.clearCart.initiate(cartId)).unwrap()
    await dispatch(loadCustomerCart({ force: true })).unwrap()
  } catch (error) {
    return rejectWithValue(getErrorMessage(error))
  }
})

function getCartError(error: unknown) {
  return getErrorMessage(error)
}

const calculateTotals = (items: TCartItem[]) => ({
  totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
  totalAmount: items.reduce((sum, item) => sum + item.totalAmount, 0),
})

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addGuestCartItem: (
      state,
      action: PayloadAction<Omit<TCartItem, "totalAmount">>
    ) => {
      const { productId, quantity, unitPrice, ...rest } = action.payload
      const existingItem = state.guestItems.find(
        (item) => item.productId === productId
      )

      if (existingItem) {
        existingItem.quantity += quantity
        existingItem.totalAmount =
          existingItem.quantity * existingItem.unitPrice
      } else {
        state.guestItems.push({
          productId,
          quantity,
          unitPrice,
          ...rest,
          totalAmount: quantity * unitPrice,
        })
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.guestItems = state.guestItems.filter(
        (item) => item.productId !== action.payload
      )
    },
    updateCartItemQuantity(
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) {
      const { productId, quantity } = action.payload
      const item = state.guestItems.find((row) => row.productId === productId)
      if (item && quantity > 0) {
        item.quantity = quantity
        item.totalAmount = quantity * item.unitPrice
      }
    },
    clearCart(state) {
      state.guestItems = []
    },
    clearGuestCart(state) {
      state.guestItems = []
    },
    clearCustomerCartState(state) {
      state.customerCart = null
      state.error = null
      state.operationStatus = "idle"
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCustomerCart.pending, (state) => {
        state.isLoading = true
        state.operationStatus = "loading"
        state.error = null
      })
      .addCase(loadCustomerCart.fulfilled, (state, action) => {
        state.customerCart = action.payload
        state.guestItems = []
        state.isLoading = false
        state.operationStatus = "succeeded"
      })
      .addCase(loadCustomerCart.rejected, (state, action) => {
        state.isLoading = false
        state.operationStatus = "failed"
        state.error = action.payload ?? "Unable to load your cart."
      })
      .addMatcher(
        (action) =>
          action.type.startsWith("cart/") &&
          action.type.endsWith("/pending") &&
          !action.type.endsWith("loadCustomerCart/pending"),
        (state) => {
          state.operationStatus = "loading"
          state.error = null
        }
      )
      .addMatcher(
        (action) =>
          action.type.startsWith("cart/") &&
          action.type.endsWith("/fulfilled") &&
          !action.type.endsWith("loadCustomerCart/fulfilled"),
        (state) => {
          state.operationStatus = "succeeded"
        }
      )
      .addMatcher(
        (action) =>
          action.type.startsWith("cart/") &&
          action.type.endsWith("/rejected") &&
          !action.type.endsWith("loadCustomerCart/rejected"),
        (state, action) => {
          state.operationStatus = "failed"
          state.error =
            "payload" in action && typeof action.payload === "string"
              ? action.payload
              : getCartError(action)
        }
      )
  },
})

export const {
  removeFromCart,
  updateCartItemQuantity,
  clearCart,
  clearGuestCart,
  clearCustomerCartState,
} = cartSlice.actions

const selectCartState = (state: RootState) => state.cart
const selectIsCustomer = (state: RootState) =>
  state.user.user?.role === "CUSTOMER"
const selectCanShowGuestCart = (state: RootState) =>
  state.auth.isInitialized && !state.user.user && !state.user.error

export const selectCartItems = createSelector(
  [selectCartState, selectIsCustomer, selectCanShowGuestCart],
  (cart, isCustomer, canShowGuestCart): TCartItem[] => {
    if (!isCustomer && canShowGuestCart) return cart.guestItems
    if (!isCustomer) return emptyItems
    if (!cart.customerCart) return emptyItems
    return cart.customerCart.items.map((item) => {
      const unitPrice = Number(item.unitPrice)
      return {
        productId: item.variant.productId,
        cartItemId: item.id,
        variantId: item.variantId,
        name: item.variant.product.name,
        image: item.variant.image ?? item.variant.product.image ?? undefined,
        unitPrice,
        quantity: item.quantity,
        totalAmount: Number(item.subtotal),
      }
    })
  }
)

export const selectCartTotalItems = createSelector(
  [selectCartItems],
  (items) => calculateTotals(items).totalItems
)

export const selectCartTotalAmount = createSelector(
  [selectCartState, selectIsCustomer, selectCanShowGuestCart, selectCartItems],
  (cart, isCustomer, canShowGuestCart, items) =>
    isCustomer && cart.customerCart
      ? Number(cart.customerCart.totalAmount)
      : canShowGuestCart
        ? calculateTotals(items).totalAmount
        : 0
)

export const selectCartLoading = (state: RootState) =>
  state.cart.isLoading || state.cart.operationStatus === "loading"
export const selectCartError = (state: RootState) => state.cart.error

export const selectCartItemByProductId = (productId: string) =>
  createSelector([selectCartItems], (items) =>
    items.find((item) => item.productId === productId)
  )

export default cartSlice.reducer
