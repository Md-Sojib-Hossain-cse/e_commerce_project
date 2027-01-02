/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import Link from "next/link"
import { Star } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { addToCart } from "@/redux/features/cart/cartSlice"
import { useAppDispatch } from "@/redux/hooks"
import ProductCardActions from "./ProductCardActions"
import ProductCardImage from "./ProductCardImage"
import ProductCardPrice, { getDiscountPercentage } from "./ProductCardPrice"
import type {
  ProductCardProduct,
  ProductCardProps,
  ProductCardVariant,
} from "./product-card.types"

interface ProductCardDetails {
  id: string
  slug?: string
  name: string
  image?: string
  price: number | null
  salePrice: number | null
  rating: number | null
  reviewCount: number | null
  stock: number | null
  inStock: boolean | null
  variantId?: string
  isBestSeller: boolean
  isFeatured: boolean
}

function validNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function productDetails(product: ProductCardProduct): ProductCardDetails {
  if ("productInfo" in product) {
    const info = product.productInfo
    const salePrice = validNumber(info.salePrice)
    const variants = product.variants ?? []
    const onlyVariantId = variants.length === 1 ? variants[0]?._id : undefined
    const stock = validNumber(info.quantity)

    return {
      id: product._id,
      slug: product.description?.slug,
      name: product.description?.name || product.name || "Product",
      image: product.featuredImg || product.gallery?.[0] || product.image,
      price: validNumber(info.price) ?? validNumber(product.price),
      salePrice,
      rating: validNumber(product.averageRating) ?? validNumber(product.rating),
      reviewCount:
        validNumber(product.reviewCount) ?? validNumber(product.totalReviews),
      stock,
      inStock: stock === null ? null : stock > 0,
      variantId: onlyVariantId,
      isBestSeller: product.isBestSeller === true,
      isFeatured: product.isFeatured === true,
    }
  }

  if ("title" in product) {
    const discount =
      product.salePrice !== null &&
      product.salePrice !== undefined &&
      product.salePrice > 0 &&
      product.salePrice < product.price
        ? product.salePrice
        : null
    return {
      id: product.id,
      name: product.title || "Product",
      image: product.image,
      price: validNumber(product.price),
      salePrice: discount,
      rating: validNumber((product as any).rating),
      reviewCount: validNumber((product as any).reviewCount),
      stock: validNumber((product as any).stock),
      inStock: (product as any).inStock ?? null,
      isBestSeller: false,
      isFeatured: false,
    }
  }

  const p = product as any
  const id = String(p.id ?? p._id ?? p.slug ?? "")
  const stock = validNumber(p.stock)
  const rawPrice =
    validNumber(p.price) ??
    (typeof p.price === "string" ? parseFloat(p.price) : null)
  const rawSalePrice =
    validNumber(p.salePrice) ??
    (typeof p.salePrice === "string" ? parseFloat(p.salePrice) : null)

  return {
    id,
    slug: p.slug,
    name: p.name || "Product",
    image: p.image ?? p.featuredImg ?? undefined,
    price: Number.isFinite(rawPrice) ? rawPrice : null,
    salePrice: Number.isFinite(rawSalePrice) ? rawSalePrice : null,
    rating: validNumber(p.averageRating) ?? validNumber(p.rating),
    reviewCount: validNumber(p.reviewCount) ?? validNumber(p.totalReviews),
    stock,
    inStock: p.inStock ?? (stock === null ? null : stock > 0),
    isBestSeller: p.isBestSeller === true,
    isFeatured: p.isFeatured === true,
  }
}

function defaultOption(
  variant: ProductCardVariant,
  option:
    | "showRating"
    | "showDiscount"
    | "showWishlist"
    | "showQuickView"
    | "showAddToCart"
    | "showStock"
) {
  switch (option) {
    case "showRating":
    case "showDiscount":
    case "showAddToCart":
      return true
    case "showWishlist":
      return variant === "shop"
    case "showQuickView":
      return false
    case "showStock":
      return variant === "shop" || variant === "todays-deal"
  }
}

function useDealCountdown(dealEndsAt?: string) {
  const [now, setNow] = useState<number | null>(null)
  const expiry = dealEndsAt ? Date.parse(dealEndsAt) : NaN

  useEffect(() => {
    if (!Number.isFinite(expiry)) return

    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [expiry])

  const remaining = now === null ? null : expiry - now
  if (!Number.isFinite(expiry) || remaining === null || remaining <= 0) {
    return null
  }
  const hours = Math.floor(remaining / 3_600_000)
  const minutes = Math.floor((remaining % 3_600_000) / 60_000)
  const seconds = Math.floor((remaining % 60_000) / 1000)
  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
}

export function ProductCardSkeleton({
  variant = "shop",
  className = "",
}: {
  variant?: ProductCardVariant
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse overflow-hidden rounded-lg border bg-white p-3 ${className}`}
    >
      <div
        className={`bg-primary-background/5 ${variant === "related" ? "aspect-[4/3]" : "aspect-square"}`}
      />
      <div className="mt-3 h-4 w-4/5 rounded bg-primary-background/5" />
      <div className="mt-2 h-4 w-2/5 rounded bg-primary-background/5" />
      <div className="mt-4 h-9 rounded bg-primary-background/5" />
    </div>
  )
}

export default function ProductCard({
  product,
  variant = "shop",
  showRating,
  showDiscount,
  showWishlist,
  showQuickView,
  showAddToCart,
  showStock,
  className = "",
  dealEndsAt,
  isWishlisted = false,
  onToggleWishlist,
  onQuickView,
}: ProductCardProps) {
  const dispatch = useAppDispatch()
  const details = productDetails(product)
  const countdown = useDealCountdown(
    variant === "todays-deal" ? dealEndsAt : undefined
  )
  const compact = variant === "related"
  const discount = getDiscountPercentage(details.price, details.salePrice)
  const rating = details.rating
  const href = `/product-details?slug=${encodeURIComponent(details.slug || details.name.split(" ").join("-").toLowerCase())}`
  const displayRating = showRating ?? defaultOption(variant, "showRating")
  const displayDiscount = showDiscount ?? defaultOption(variant, "showDiscount")
  const displayWishlist = showWishlist ?? defaultOption(variant, "showWishlist")
  const displayQuickView =
    showQuickView ?? defaultOption(variant, "showQuickView")
  const displayAddToCart =
    showAddToCart ?? defaultOption(variant, "showAddToCart")
  const displayStock = showStock ?? defaultOption(variant, "showStock")
  const canAddToCart =
    displayAddToCart &&
    Boolean(details.id) &&
    details.price !== null &&
    details.price > 0 &&
    details.inStock !== false

  const handleAddToCart = async () => {
    if (!details.id) {
      toast.error("This product cannot be added to the cart.")
      return
    }
    const unitPrice =
      discount && details.salePrice !== null
        ? details.salePrice
        : (details.price ?? 0)
    const result = await dispatch(
      addToCart({
        productId: details.id,
        name: details.name,
        image: details.image,
        quantity: 1,
        unitPrice,
        ...(details.variantId ? { variantId: details.variantId } : {}),
      })
    )

    if (addToCart.fulfilled.match(result)) {
      toast.success("Product successfully added to cart.")
    } else {
      toast.error(result.payload ?? "Unable to add this product to your cart.")
    }
  }

  const cardTone =
    variant === "todays-deal"
      ? "border-amber-200 bg-gradient-to-b from-amber-50/80 to-white"
      : variant === "top-reviewed"
        ? "border-yellow-100"
        : "border-primary-background/10"

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cardTone} ${className}`}
    >
      <div className="relative">
        <Link
          href={href}
          aria-label={`View details for ${details.name}`}
          className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div
            className={`relative w-full overflow-hidden rounded-lg bg-gray-50 ${compact ? "aspect-[4/3]" : "aspect-square"}`}
          >
            <ProductCardImage
              key={details.image ?? "product-image-fallback"}
              src={details.image}
              alt={details.name}
              sizes={
                compact
                  ? "(max-width: 640px) 70vw, 220px"
                  : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px"
              }
              className="object-cover p-0 transition-transform duration-500 group-hover:scale-110"
            />
            {variant === "todays-deal" ? (
              <span className="absolute top-1 left-1 rounded-md bg-amber-500 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
                Today&apos;s deal
              </span>
            ) : discount && displayDiscount ? (
              <span className="absolute top-1 left-1 rounded-md bg-primary-background px-3 py-1 text-[10px] font-bold text-white shadow-sm">
                {discount}% OFF
              </span>
            ) : null}
          </div>

          <div className="pt-3">
            {variant === "top-reviewed" && details.isBestSeller ? (
              <span className="mb-1 inline-flex rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-semibold text-yellow-800">
                Bestseller
              </span>
            ) : variant === "top-reviewed" && details.isFeatured ? (
              <span className="mb-1 inline-flex rounded-full bg-primary-background/5 px-2 py-0.5 text-[10px] font-semibold text-primary-background">
                Popular
              </span>
            ) : null}
            <h3
              className={`mt-3 line-clamp-2 min-h-12 font-medium text-slate-800 ${compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"}`}
            >
              {details.name}
            </h3>

            {displayRating && rating !== null && rating > 0 && rating <= 5 ? (
              <div
                className="mt-1 flex min-h-5 items-center gap-1 text-xs"
                aria-label={`Rated ${rating.toFixed(1)} out of 5${details.reviewCount !== null ? ` from ${details.reviewCount} reviews` : ""}`}
              >
                <Star
                  aria-hidden="true"
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                />
                <span className="font-semibold text-slate-900">
                  {rating.toFixed(1)}
                </span>
                {details.reviewCount !== null && details.reviewCount > 0 ? (
                  <span className="text-slate-400">
                    ({details.reviewCount})
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="mt-3">
              <ProductCardPrice
                price={details.price}
                salePrice={details.salePrice}
                showDiscount={displayDiscount}
                compact={compact}
              />
            </div>
          </div>
        </Link>

        <ProductCardActions
          product={product}
          variant={variant}
          showWishlist={displayWishlist}
          showQuickView={displayQuickView}
          showAddToCart={false}
          isWishlisted={isWishlisted}
          onToggleWishlist={onToggleWishlist}
          onQuickView={onQuickView}
          onAddToCart={handleAddToCart}
        />
      </div>

      {variant === "todays-deal" && countdown ? (
        <p className="mt-2 text-center text-xs font-semibold text-amber-800">
          Deal ends in {countdown}
        </p>
      ) : null}

      {displayStock && (details.stock !== null || details.inStock !== null) ? (
        <p
          className={`mt-2 text-xs font-medium ${details.inStock === false ? "text-red-600" : "text-emerald-700"}`}
        >
          {details.inStock === false
            ? "Out of stock"
            : details.stock !== null && details.stock <= 5
              ? `Only ${details.stock} left`
              : "In stock"}
        </p>
      ) : null}

      {canAddToCart ? (
        <div className="mt-auto pt-3">
          <ProductCardActions
            product={product}
            variant={variant}
            showWishlist={false}
            showQuickView={false}
            showAddToCart
            isWishlisted={isWishlisted}
            onAddToCart={handleAddToCart}
          />
        </div>
      ) : null}
    </article>
  )
}
