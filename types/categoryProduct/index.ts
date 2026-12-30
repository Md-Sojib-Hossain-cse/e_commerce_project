export type TProductBrand = {
  id: string
  name: string
  slug: string
}

export type TProductReview = {
  rating: number
}

export type TCategoryProductItem = {
  id: string
  category: {
    id: string
    name: string
    slug: string
  }
  product: {
    id: string
    name: string
    slug: string
    brand: TProductBrand | null
    image: string | null
    isBestSeller: boolean
    isNewArrival: boolean
    isFeatured: boolean
    price: string
    salePrice: string | null
    metaTitle: string | null
    metaDescription: string | null
    description: string | null
    review: TProductReview[]
    status: "DRAFT" | "ACTIVE" | "INACTIVE"
    createdAt: string
  }
}

export type TGetSpecificCategoryAllProductsResponse = TCategoryProductItem[]

export type TGetAllProductsOfSpecificCategoryQuery = {
  categorySlug: string
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
  isDeleted?: boolean
}
