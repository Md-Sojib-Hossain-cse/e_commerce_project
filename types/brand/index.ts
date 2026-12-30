import type { BrandStatus, UserRoles } from "@/types/enums"

export type TBrand = {
  id: string
  name: string
  slug: string
  description?: string
  logo?: string
  banner?: string
  website?: string
  isFeatured: boolean
  displayOrder: number
  status: BrandStatus
  createdAt: Date
  updatedAt: Date
  createdBy: {
    name: string
    role: UserRoles
  }
}

export type TGetBrands = {
  meta: {
    page: number
    limit: number
    total: number
  }
  result: TBrand[]
}

export type TBrandQuery = {
  searchTerm?: string
  page?: number
  limit?: number
  sortOrder?: "asc" | "desc"
  isFeatured?: boolean
  status?: BrandStatus
  sortBy?:
    | "name"
    | "slug"
    | "description"
    | "isFeatured"
    | "displayOrder"
    | "createdAt"
    | "updatedAt"
}

