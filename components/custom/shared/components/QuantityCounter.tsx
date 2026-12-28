"use client"

import { Button } from "@/components/ui/button"
import { updateCartItemQuantity } from "@/redux/features/cart/cartSlice"
import { updateCustomerCartItem } from "@/redux/features/cart/cartSlice"
import { useAppDispatch } from "@/redux/hooks"
import { selectCurrentUser } from "@/redux/features/user/userSlice"
import { useAppSelector } from "@/redux/hooks"
import { useState } from "react"
import { toast } from "sonner"

interface QuantityCounterProps {
  quantity: number
  limit: number
  type?: string
  productId?: string
  cartItemId?: string
}

const QuantityCounter = ({
  quantity,
  limit,
  type,
  productId,
  cartItemId,
}: QuantityCounterProps) => {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector(selectCurrentUser)

  const [pendingQuantity, setPendingQuantity] = useState<number | null>(null)
  const counterQuantity = pendingQuantity ?? quantity ?? 1

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > limit) return

    if (type === "cartItem" && currentUser?.role === "CUSTOMER") {
      if (!cartItemId) return
      setPendingQuantity(newQuantity)
      const result = await dispatch(
        updateCustomerCartItem({ itemId: cartItemId, quantity: newQuantity })
      )
      if (updateCustomerCartItem.rejected.match(result)) {
        setPendingQuantity(null)
        toast.error(result.payload ?? "Unable to update this item.")
      } else {
        setPendingQuantity(null)
      }
      return
    }

    if (type === "cartItem" && productId) {
      dispatch(updateCartItemQuantity({ productId, quantity: newQuantity }))
    }
  }

  const increaseQuantity = () => {
    handleQuantityChange(counterQuantity + 1)
  }

  const decreaseQuantity = () => {
    handleQuantityChange(counterQuantity - 1)
  }

  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={decreaseQuantity}
        disabled={counterQuantity <= 1}
        className="rounded-lg border border-primary-background/10 bg-primary-white px-3 py-2 text-primary-background hover:bg-primary-background/5"
      >
        −
      </Button>

      <span className="min-w-4 text-center">{counterQuantity}</span>

      <Button
        onClick={increaseQuantity}
        disabled={counterQuantity >= limit}
        className="rounded-lg border border-primary-background/10 bg-primary-white px-3 py-2 text-primary-background hover:bg-primary-background/5"
      >
        +
      </Button>
    </div>
  )
}

export default QuantityCounter
