export type IProduct = any
export type ProductData = any
export type UIProduct = any
export type RemoteCategory = any
export type RemoteProduct = any
export type IPrivacyPolicy = any
export type IReturnPolicy = any
export type IFAQ = any

import { ProductStatus } from "./../../../e_commerce_backend/generated/prisma/enums"
import { TProductStatus } from "../enums"

export type TProductBrand = {
  id: string
  name: string
  slug: string
  logo: string | null
}

export type TProductCategory = {
  id: string
  name: string
  slug: string
}

export type TProductCategoryRelation = {
  category: TProductCategory
}

export type TProduct = {
  id: string
  name: string
  slug: string
  shortDescription: string | null
  price: string
  salePrice: string | null
  image: string | null
  status: TProductStatus
  isFeatured: boolean
  isNewArrival: boolean
  isBestSeller: boolean
  publishedAt: string | null
  createdAt: string
  brand: TProductBrand | null
  categoryProducts: TProductCategoryRelation[]
}

export type TProductVariant = {
  id: string
  sku: string
  barcode: string | null
  color: string | null
  colorCode: string | null
  size: string | null
  price: string
  salePrice: string | null
  stock: number
  image: string | null
  status: string
}

export type TProductGalleryItem = {
  id: string
  url: string
  alt: string | null
  logo: string | null
  isPrimary: boolean
  sortOrder: number
}

export type TProductSizeMeasurement = {
  id: string
  size: string
  measurements: Record<string, unknown>
  sortOrder: number
}

export type TProductSizeChart = {
  id: string
  name: string
  unit: string
  measurements: TProductSizeMeasurement[]
}

export type TProductDetail = TProduct & {
  description: string
  updatedAt: string
  brand: (TProductBrand & { logo: string | null }) | null
  sizeChart: TProductSizeChart | null
  categoryProducts: {
    category: TProductCategory & { image: string | null }
  }[]
  variant: TProductVariant[]
  gallery: TProductGalleryItem[]
}

export type TProductMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type TGetAllProducts = {
  result: TProduct[]
  meta: TProductMeta
}

export type TProductQuery = {
  searchTerm?: string
  page?: number
  limit?: number
  sortBy?:
    | "name"
    | "price"
    | "salePrice"
    | "status"
    | "isFeatured"
    | "isNewArrival"
    | "isBestSeller"
    | "publishedAt"
    | "createdAt"
    | "updatedAt"
  sortOrder?: "asc" | "desc"
  priceFrom?: number
  priceTo?: number
  status?: ProductStatus
  isFeatured?: boolean
  isNewArrival?: boolean
  isBestSeller?: boolean
  isDiscounted?: boolean
  brandId?: string
  categoryId?: string
  sizeChartId?: string
  publishedAtFrom?: string
  publishedAtTo?: string
  createdAtFrom?: string
  createdAtTo?: string
}
