export type UserRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN" | "STUFF"
export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED"

export interface AuthenticatedUser {
  id: string
  name: string
  email: string
  phone?: string | null
  image?: string | null
  dateOfBirth?: string | null
  role: UserRole
  status: UserStatus
  emailVerifiedAt?: string | null
  phoneVerifiedAt?: string | null
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

export type RegisterRequest = {
  name: string
  email: string
  password: string
}

export type LoginRequest = {
  email: string
  password: string
  isRemember: "true" | "false"
}
