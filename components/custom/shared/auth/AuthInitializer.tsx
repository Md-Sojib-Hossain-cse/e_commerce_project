"use client"

import { useEffect, useRef } from "react"
import { initializeCurrentUser } from "@/redux/features/user/userSlice"
import { loadCustomerCart, clearGuestCart } from "@/redux/features/cart/cartSlice"
import { sessionInitialized } from "@/redux/features/auth/authSlice"
import { useAppDispatch } from "@/redux/hooks"

export function AuthInitializer({
  children,
}: {
  children: React.ReactNode
}) {
  const dispatch = useAppDispatch()
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const initialize = async () => {
      const result = await dispatch(initializeCurrentUser())
      if (
        initializeCurrentUser.fulfilled.match(result) &&
        result.payload?.role === "CUSTOMER"
      ) {
        dispatch(clearGuestCart())
        void dispatch(loadCustomerCart())
      }
      dispatch(sessionInitialized())
    }

    void initialize()
  }, [dispatch])

  return children
}
