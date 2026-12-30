import { TCategoryStatus, UserRoles } from "../enums"

export type TSubCategory = {
  id: string
  name: string
  slug: string
}

export type TCategories = {
  id: string
  name: string
  slug: string
  subCategories?: TSubCategory[]
}

export type TGetCategories = {
  meta: {
    page: number
    limit: number
    total: number
  }
  result: TCategory[]
}

export type TCategory = {
  id: string
  name: string
  slug: string
  image: string
  icon?: string
  displayOrder?: number
  status: TCategoryStatus
  createdAt: Date
  isFeatured: boolean
  parent?: TSubCategory
  createdBy: {
    name: string
    role: UserRoles
  }
  children: TSubCategory[]
}

export type TCategoryQuery = {
  searchTerm?: string
  page?: number
  limit?: number
  sortOrder?: "asc" | "desc"
  isFeatured?: boolean
  status?: TCategoryStatus
  createdAtFrom?: string
  createdAtTo?: string
  sortBy?:
    | "name"
    | "isFeatured"
    | "displayOrder"
    | "status"
    | "createdAt"
    | "updatedAt"
}
