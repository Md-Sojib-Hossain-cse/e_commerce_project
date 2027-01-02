import type { IProduct, ProductData, UIProduct } from "@/types/demo"
import type { TProduct } from "@/types/product"

export type ProductCardVariant =
  | "discount"
  | "new-arrival"
  | "best-seller"
  | "shop"
  | "related"
  | "todays-deal"
  | "top-reviewed"

export type ProductCardProduct = IProduct | ProductData | TProduct | UIProduct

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

