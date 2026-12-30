import { selectCartTotalAmount } from "@/redux/features/cart/cartSlice"
import { useAppSelector } from "@/redux/hooks"
import { Shield, Tag } from "lucide-react"

interface CheckoutOrderSummaryProps {
  coupon?: {
    code: string
    discountAmount: number
    discountedTotal: number
  } | null
}

export default function CheckoutOrderSummary({ coupon }: CheckoutOrderSummaryProps) {
  const subtotal = useAppSelector(selectCartTotalAmount)
  const totalAmount = coupon ? coupon.discountedTotal : subtotal

  return (
    <aside className="rounded-2xl border bg-white p-5 shadow-sm md:p-8">
      <h2 className="mb-6 text-lg font-semibold">Order Summary</h2>

      <div className="space-y-5 border-y py-6">
        <div className="flex justify-between border-b border-primary-background/5 pb-4 text-primary-background/80">
          <span className="text-sm">Subtotal</span>
          <span className="text-sm">৳ {subtotal}</span>
        </div>

        {coupon && (
          <div className="flex justify-between border-b border-primary-background/5 pb-4 text-success-foreground">
            <span className="text-sm flex items-center gap-1">
              <Tag className="size-3" />
              Coupon ({coupon.code})
            </span>
            <span className="text-sm">- ৳ {coupon.discountAmount}</span>
          </div>
        )}

        <div className="flex justify-between text-primary-background/80">
          <span className="text-sm">Shipping</span>
          <span className="text-sm">৳ 0.00</span>
        </div>

        <div className="flex justify-between text-primary-background/80">
          <span className="text-sm">VAT</span>
          <span className="text-sm">৳ 0.00</span>
        </div>
      </div>

      <div className="flex justify-between py-6 text-lg font-bold">
        <span>Total</span>
        <span>৳ {totalAmount}</span>
      </div>

      <p className="mb-5 flex items-center justify-center gap-1 rounded-md bg-gray-50 p-3 text-center text-sm">
        <Shield className="h-4 w-4 text-success-foreground" />
        <span className="text-xs text-primary-background/80">
          Secure SSL encrypted checkout
        </span>
      </p>
    </aside>
  )
}
