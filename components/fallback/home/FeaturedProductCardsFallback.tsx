"use client"

export default function FeaturedProductCardsFallback() {
  return (
    <section
      id="category-product-cards-fallback"
      className="w-full bg-white"
      aria-label="Loading products"
    >
      <div className="mx-auto w-full max-w-7xl px-3 md:px-4 xl:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg border bg-white shadow-xs"
            >
              <div className="flex flex-col items-center justify-center p-4">
                {/* Image skeleton */}
                <div className="relative grid aspect-4/3 w-full max-w-[320px] place-items-center overflow-hidden">
                  <div className="h-full w-full animate-pulse rounded-md bg-gray-200" />
                </div>

                <div className="w-full">
                  {/* Product name skeleton */}
                  <div className="mt-3 h-5 w-3/4 animate-pulse rounded bg-gray-200" />

                  {/* Product price skeleton */}
                  <div className="mt-4 h-5 w-1/3 animate-pulse rounded bg-gray-200" />

                  {/* Add to cart button skeleton */}
                  <div className="mt-3 h-10 w-full animate-pulse rounded-md bg-gray-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
