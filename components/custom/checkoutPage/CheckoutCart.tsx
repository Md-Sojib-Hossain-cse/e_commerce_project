"use client"

import { Button } from "@/components/ui/button"
import QuantityCounter from "../shared/components/QuantityCounter"
import { ListChecks } from "lucide-react"
import Image from "next/image"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import {
  removeCustomerCartItem,
  removeFromCart,
  selectCartTotalItems,
} from "@/redux/features/cart/cartSlice"
import { selectCurrentUser } from "@/redux/features/user/userSlice"
import type { TCartItem } from "@/redux/features/cart/cartSlice"
import { toast } from "sonner"

import CouponCodeInput from "@/components/custom/cart/CouponCodeInput"

interface CheckoutCartProps {
  cartItems: TCartItem[]
  onCouponApplied?: (couponCode: string, discountAmount: number, discountedTotal: number) => void
  onCouponRemoved?: () => void
}

export default function CheckoutCart({
  cartItems,
  onCouponApplied,
  onCouponRemoved,
}: CheckoutCartProps) {
  const cartItemCount = useAppSelector(selectCartTotalItems)
  const currentUser = useAppSelector(selectCurrentUser)
  const dispatch = useAppDispatch()

  const handleRemoveItem = async (item: TCartItem) => {
    if (currentUser?.role === "CUSTOMER") {
      if (!item.cartItemId) return
      const result = await dispatch(removeCustomerCartItem(item.cartItemId))
      if (removeCustomerCartItem.rejected.match(result)) {
        toast.error(result.payload ?? "Unable to remove this item.")
      }
      return
    }
    dispatch(removeFromCart(item.productId))
  }

  return (
    <section>
      <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold">
        <ListChecks className="h-9 w-9 rounded-full bg-primary-background/5 p-2" />
        <span>Your Items: ({cartItemCount || cartItems.length || 0})</span>
      </h2>

      <div className="space-y-4 overflow-y-auto pr-2">
        {cartItems.map((item, index) => (
          <div
            key={item.productId ?? index}
            className="flex flex-col flex-wrap items-start gap-4 rounded-md bg-gray-50 p-4 sm:flex-nowrap md:flex-row md:items-center"
          >
            {/* Product image and information */}
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-orange-100">
                <Image
                  src={
                    item.image ||
                    "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041519/samples/breakfast.jpg"
                  }
                  alt={item.name || "product"}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold">
                  {item.name || "Unknown Product"}
                </h3>
                <p className="text-sm text-gray-500">৳{item.unitPrice}</p>
                <p className="text-sm text-gray-500">Selected variants</p>
              </div>
            </div>

            {/* Quantity and price controls */}
            <div className="flex flex-row items-center gap-4">
              <QuantityCounter
                quantity={item.quantity || 1}
                limit={20}
                type="cartItem"
                productId={item.productId}
                cartItemId={item.cartItemId}
              />

              <span className="w-16 text-center text-sm">
                ৳ {item.totalAmount || item.unitPrice * item.quantity}
              </span>

              <Button
                onClick={() => void handleRemoveItem(item)}
                className="bg-transparent text-lg text-destructive-background hover:bg-destructive-background/5"
              >
                x
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <CouponCodeInput
          onCouponApplied={onCouponApplied}
          onCouponRemoved={onCouponRemoved}
        />
      </div>
    </section>
  )
}
