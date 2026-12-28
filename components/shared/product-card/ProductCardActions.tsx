"use client"

import type { MouseEvent } from "react"
import { Heart, Search, ShoppingCart } from "lucide-react"
import type {
  ProductCardProduct,
  ProductCardVariant,
} from "./product-card.types"

interface ProductCardActionsProps {
  product: ProductCardProduct
  variant: ProductCardVariant
  showWishlist: boolean
  showQuickView: boolean
  showAddToCart: boolean
  isWishlisted: boolean
  onToggleWishlist?: (product: ProductCardProduct) => void
  onQuickView?: (product: ProductCardProduct) => void
  onAddToCart: () => void
}

function stopCardNavigation(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault()
  event.stopPropagation()
}

export default function ProductCardActions({
  product,
  variant,
  showWishlist,
  showQuickView,
  showAddToCart,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: ProductCardActionsProps) {
  const compact = variant === "related"
  const productName =
    "title" in product ? product.title : "name" in product ? product.name : null

  return (
    <>
      {(showWishlist && onToggleWishlist) || (showQuickView && onQuickView) ? (
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
          {showWishlist && onToggleWishlist ? (
            <button
              type="button"
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              aria-pressed={isWishlisted}
              onClick={(event) => {
                stopCardNavigation(event)
                onToggleWishlist(product)
              }}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-primary-background shadow-sm transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Heart
                className="h-4 w-4"
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>
          ) : null}
          {showQuickView && onQuickView ? (
            <button
              type="button"
              aria-label={`Quick view ${productName ?? "product"}`}
              onClick={(event) => {
                stopCardNavigation(event)
                onQuickView(product)
              }}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-primary-background shadow-sm transition-colors hover:bg-primary-background hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Search className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      ) : null}

      {showAddToCart ? (
        <button
          type="button"
          onClick={(event) => {
            stopCardNavigation(event)
            onAddToCart()
          }}
          className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary-background px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-background/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${compact ? "h-9 text-xs" : ""}`}
        >
          <ShoppingCart aria-hidden="true" className="h-4 w-4" />
          <span>Add to cart</span>
        </button>
      ) : null}
    </>
  )
}
