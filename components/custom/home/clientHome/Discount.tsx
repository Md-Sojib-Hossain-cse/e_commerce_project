"use client"

import type { ProductCardProduct } from "@/components/shared/product-card/product-card.types"
import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/product-card/ProductCard"

type Props = {
  data?: ProductCardProduct[]
  loading?: boolean
  error?: boolean
  title?: string
  limit?: number
}

export default function Discount({
  data = [],
  loading = false,
  error = false,
  title = "Discounted products",
  limit = 6,
}: Props) {
  if (loading) {
    return (
      <section aria-label={title} className="w-full py-2">
        <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
          {Array.from({ length: limit }).map((_, index) => (
            <ProductCardSkeleton key={index} variant="discount" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <p
        role="status"
        className="py-8 text-center text-sm text-primary-background/70"
      >
        Discounted products could not be loaded.
      </p>
    )
  }

  const discountedProducts = data
    .filter((product) => {
      if ("productInfo" in product) {
        return (
          product.productInfo.price > 0 &&
          product.productInfo.salePrice > 0 &&
          product.productInfo.salePrice < product.productInfo.price
        )
      }
      if ("title" in product) {
        return (
          product.salePrice !== null &&
          product.salePrice !== undefined &&
          product.salePrice > 0 &&
          product.salePrice < product.price
        )
      }
      return (
        product.salePrice !== null &&
        product.salePrice !== undefined &&
        product.salePrice > 0 &&
        product.salePrice < product.price
      )
    })
    .slice(0, limit)

  return (
    <section aria-label={title} className="w-full py-2">
      {discountedProducts.length === 0 ? (
        <p className="py-8 text-center text-sm text-primary-background/70">
          No discounted products are available right now.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
          {discountedProducts.map((product, index) => (
            <ProductCard
              key={
                "title" in product
                  ? product.id
                  : "productInfo" in product
                    ? product._id
                    : (product._id ?? product.id ?? index)
              }
              product={product}
              variant="discount"
            />
          ))}
        </div>
      )}
    </section>
  )
}
