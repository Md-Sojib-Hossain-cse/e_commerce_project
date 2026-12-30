import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { selectCartTotalAmount } from "@/redux/features/cart/cartSlice"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { useValidateCouponMutation } from "@/redux/features/coupon/couponApi"
import { useGetActiveCouponsQuery } from "@/redux/features/coupon/couponApi"
import { toast } from "sonner"
import { useState, useCallback } from "react"

interface CouponCodeInputProps {
  onCouponApplied?: (
    couponCode: string,
    discountAmount: number,
    discountedTotal: number
  ) => void
  onCouponRemoved?: () => void
}

export default function CouponCodeInput({
  onCouponApplied,
  onCouponRemoved,
}: CouponCodeInputProps) {
  const [couponCode, setCouponCode] = useState("")
  const [isValidating, setIsValidating] = useState(false)
  const [isApplied, setIsApplied] = useState(false)

  const dispatch = useAppDispatch()
  const [validateCouponMutation] = useValidateCouponMutation()

  const cartTotal = useAppSelector(selectCartTotalAmount)

  const { data: activeCouponsData, isLoading: isCouponsLoading } =
    useGetActiveCouponsQuery()

  const handleValidateCoupon = useCallback(
    async (code: string, orderAmount: number) => {
      setIsValidating(true)

      try {
        const result = await validateCouponMutation({
          code,
          orderAmount,
        }).unwrap()

        if (result.valid && result.couponId) {
          setIsApplied(true)
          onCouponApplied?.(
            result.code,
            result.discountAmount,
            result.discountedOrderAmount
          )
          toast.success("Coupon applied successfully!")
        } else {
          setIsApplied(false)
          toast.error(result.message || "Invalid coupon code.")
        }
      } catch (error: any) {
        setIsApplied(false)
        toast.error(error.message || "Coupon validation failed.")
      } finally {
        setIsValidating(false)
      }
    },
    [validateCouponMutation, onCouponApplied]
  )

  const handleApplyCoupon = useCallback(() => {
    if (!couponCode.trim()) return
    const orderAmount = cartTotal || 0
    handleValidateCoupon(couponCode.trim(), orderAmount)
  }, [couponCode, cartTotal, handleValidateCoupon])

  const handleRemoveCoupon = useCallback(() => {
    setIsApplied(false)
    setCouponCode("")
    onCouponRemoved?.()
    toast.success("Coupon removed.")
  }, [onCouponRemoved])

  return (
    <div className="space-y-4">
      <div className="rounded-md border bg-gray-50 p-4">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <Input
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              disabled={isValidating}
              className="w-full"
            />
          </div>

          <Button
            type="button"
            onClick={handleApplyCoupon}
            disabled={!couponCode.trim() || isValidating || isApplied}
            className="flex items-center gap-2"
          >
            {isValidating ? "Validating..." : "Apply"}
          </Button>
        </div>

        {isApplied && (
          <div className="mt-4 rounded-md border border-primary-background/25 bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-primary-background">
                Coupon Applied: {couponCode}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveCoupon}
                className="h-auto p-1 text-destructive-background"
              >
                Remove
              </Button>
            </div>
          </div>
        )}

        {!couponCode.trim() && !isApplied && activeCouponsData?.data?.length ? (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-primary-background/70">
              Available Coupons:
            </p>
            <div className="flex flex-wrap gap-2">
              {activeCouponsData.data.map((coupon: any) => (
                <button
                  key={coupon.id}
                  type="button"
                  onClick={() => setCouponCode(coupon.code)}
                  className="rounded border border-primary-background/20 bg-white px-2.5 py-1 text-xs hover:border-primary-background"
                >
                  <span className="font-bold">{coupon.code}</span> (
                  {coupon.type === "PERCENTAGE"
                    ? `${coupon.value}% off`
                    : `৳${coupon.value}`}
                  )
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
