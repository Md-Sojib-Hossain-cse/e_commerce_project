"use client"

import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/product-card/ProductCard"
import { useGetAllProductsQuery } from "@/redux/features/product/productApi"

export default function BestSeller() {
  const { isLoading, isFetching, isError, isSuccess, data } =
    useGetAllProductsQuery({
      page: 1,
      limit: 6,
      isBestSeller: true,
      sortBy: "createdAt",
      sortOrder: "desc",
    })
  if (isFetching || isLoading) {
    return (
      <section aria-label={"Today's Deal"} className="w-full py-2">
        <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductCardSkeleton key={index} variant="discount" />
          ))}
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <p
        role="status"
        className="py-8 text-center text-sm text-primary-background/70"
      >
        Best selling products could not be loaded.
      </p>
    )
  }

  return (
    <section aria-label={"Discounted Products"} className="w-full py-2">
      {isSuccess && data.result.length === 0 ? (
        <p className="py-8 text-center text-sm text-primary-background/70">
          No Best selling products are available right now.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
          {isSuccess &&
            data?.result.map((product, index) => (
              <ProductCard
                key={
                  "title" in product
                    ? product.id
                    : "productInfo" in product
                      ? product.id
                      : (product.id ?? index)
                }
                product={product}
                variant="best-seller"
              />
            ))}
        </div>
      )}
    </section>
  )
}
