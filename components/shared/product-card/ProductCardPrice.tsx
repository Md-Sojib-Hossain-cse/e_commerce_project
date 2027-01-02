interface ProductCardPriceProps {
  price: number | null
  salePrice: number | null
  showDiscount: boolean
  compact?: boolean
}

export function getDiscountPercentage(
  price: number | null,
  salePrice: number | null
) {
  if (
    price === null ||
    salePrice === null ||
    !Number.isFinite(price) ||
    !Number.isFinite(salePrice) ||
    price <= 0 ||
    salePrice < 0 ||
    salePrice >= price
  ) {
    return null
  }

  return Math.max(1, Math.round(((price - salePrice) / price) * 100))
}

function formatPrice(price: number) {
  return `৳${Math.round(price).toLocaleString("en-BD")}`
}

export default function ProductCardPrice({
  price,
  salePrice,
  showDiscount,
  compact = false,
}: ProductCardPriceProps) {
  const discount = getDiscountPercentage(price, salePrice)
  const currentPrice = discount ? salePrice : price

  if (currentPrice === null) return null

  return (
    <div className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1">
      <span
        className={`font-semibold text-primary-background ${compact ? "text-sm" : "text-base sm:text-lg"}`}
      >
        {formatPrice(currentPrice)}
      </span>
      {discount && showDiscount && price !== null ? (
        <>
          <span className="text-xs text-primary-background/50 line-through decoration-red-500">
            {formatPrice(price)}
          </span>
          <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-600">
            {discount}% OFF
          </span>
        </>
      ) : null}
    </div>
  )
}
