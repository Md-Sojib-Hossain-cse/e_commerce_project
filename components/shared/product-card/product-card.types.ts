import type { IProduct, ProductData, UIProduct } from "@/types/product"

export type ProductCardVariant =
  "discount" | "todays-deal" | "top-reviewed" | "shop" | "related"

export type ProductCardProduct = IProduct | ProductData | UIProduct

export interface ProductCardProps {
  product: ProductCardProduct
  variant?: ProductCardVariant
  showRating?: boolean
  showDiscount?: boolean
  showWishlist?: boolean
  showQuickView?: boolean
  showAddToCart?: boolean
  showStock?: boolean
  className?: string
  dealEndsAt?: string
  isWishlisted?: boolean
  onToggleWishlist?: (product: ProductCardProduct) => void
  onQuickView?: (product: ProductCardProduct) => void
}
