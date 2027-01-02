"use client"

import Image from "next/image"
import { useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAppDispatch } from "@/redux/hooks"
import { addToCart } from "@/redux/features/cart/cartSlice"
import { toast } from "sonner"
import { useGetSpecificCategoryAllProductsQuery } from "@/redux/features/categoryProduct/categoryProductApi"
import CategoryProductCardsFallback from "@/components/fallback/home/FeaturedProductCardsFallback"

function isValidImageUrl(src: string): boolean {
  try {
    const url = new URL(src)

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      (/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(url.pathname) ||
        /res\.cloudinary\.com$|images\.unsplash\.com$|picsum\.photos$/.test(
          url.hostname
        ))
    )
  } catch {
    return false
  }
}

function getProductPrice(price?: string | null, salePrice?: string | null) {
  const sale = Number(salePrice)
  const regular = Number(price)

  const finalPrice =
    salePrice !== null &&
    salePrice !== undefined &&
    salePrice !== "" &&
    Number.isFinite(sale) &&
    sale > 0
      ? sale
      : Number.isFinite(regular) && regular > 0
        ? regular
        : undefined

  return finalPrice
}

export default function FeaturedProductCards() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const dispatch = useAppDispatch()

  const selectedKey = (
    searchParams.get("category") ||
    searchParams.get("slug") ||
    searchParams.get("cat") ||
    ""
  )
    .trim()
    .toLowerCase()

  const categorySlug = selectedKey || "all"

  // Fetch actual category products
  const {
    data: categoryProductData,
    isLoading,
    isFetching,
    error,
  } = useGetSpecificCategoryAllProductsQuery({
    categorySlug,
    page: 1,
    limit: 3,
    sortBy: "id",
    sortOrder: "desc",
    isDeleted: false,
  })

  // Extract actual products from nested API response
  const items = useMemo(() => {
    if (!categoryProductData?.length) return []

    return categoryProductData.map(({ product }) => {
      const unitPrice = getProductPrice(product.price, product.salePrice)

      return {
        id: product.id,
        title: product.name,
        image:
          product.image && isValidImageUrl(product.image)
            ? product.image
            : undefined,
        priceText:
          unitPrice !== undefined
            ? `৳ ${Math.round(unitPrice).toLocaleString("en-BD")}`
            : undefined,
        unitPrice: unitPrice ?? 0,
      }
    })
  }, [categoryProductData])

  const showEmpty =
    !!selectedKey && !isLoading && !isFetching && items.length === 0

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement>,
    item: (typeof items)[number]
  ) => {
    e.stopPropagation()
    e.preventDefault()

    const result = await dispatch(
      addToCart({
        productId: item.id,
        name: item.title,
        image: item.image || "image.jpg",
        quantity: 1,
        unitPrice: item.unitPrice,
      })
    )

    if (addToCart.fulfilled.match(result)) {
      toast.success("Product successfully added to cart.")
    } else {
      toast.error(result.payload ?? "Unable to add this product to your cart.")
    }
  }

  const goDetails = (productId: string) => {
    router.push(`/product-details?id=${encodeURIComponent(productId)}`)
  }

  if (isFetching || isLoading) return <CategoryProductCardsFallback />

  return (
    <section id="category-product-cards" className="w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-3 md:px-4 xl:px-6">
        {error ? (
          <div className="py-6 text-center text-sm text-red-500">
            Unable to load products. Please try again.
          </div>
        ) : showEmpty ? (
          <div className="flex min-h-62.5 items-center justify-center py-6 text-center text-sm text-gray-600">
            There is no product in this Category.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-3">
            {items.slice(0, 3).map((it, i) => {
              const src = it.image || "/placeholder.png"

              return (
                <div
                  key={i}
                  onClick={() => goDetails(it.id)}
                  className="group text-left"
                  aria-label={`View ${it.title}`}
                >
                  <div className="relative overflow-hidden rounded-lg border bg-white shadow-xs transition-shadow hover:-top-1 hover:scale-[1.01] hover:shadow-md">
                    <div className="flex flex-col items-center justify-center p-4">
                      <div className="relative grid aspect-4/3 w-full max-w-[320px] place-items-center overflow-hidden">
                        <Image
                          src={src}
                          alt={it.title}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="w-full">
                        <p className="mt-3 line-clamp-1 text-sm font-medium text-gray-800 md:text-base">
                          {it.title}
                        </p>

                        {it.priceText && (
                          <p className="pt-3 text-base font-bold text-primary-background">
                            {it.priceText}
                          </p>
                        )}

                        <Button
                          onClick={(e) => handleAddToCart(e, it)}
                          className="mt-3 w-full p-5"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
