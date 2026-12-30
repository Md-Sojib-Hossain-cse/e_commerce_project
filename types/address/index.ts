import type { AddressType } from "@/types/enums"

export type TAddress = {
  id: string
  name: string
  phone: string
  addressType: AddressType
  addressLine: string
  city: string
  district: string
  postalCode?: string
  country: string
  landmark?: string
  deliveryInstructions: string
  isDefaultBilling: boolean
  isDefaultShipping: boolean
  createdAt: string
}

export type TCreateAddress = {
  name: string
  phone: string
  addressType: AddressType
  addressLine: string
  city: string
  district: string
  postalCode?: string
  country: string
  landmark?: string
  deliveryInstructions: string
  isDefaultBilling?: boolean
  isDefaultShipping?: boolean
}

export type TUpdateAddress = {
  name?: string
  phone?: string
  addressType?: AddressType
  addressLine?: string
  city?: string
  district?: string
  postalCode?: string
  country?: string
  landmark?: string
  deliveryInstructions?: string
  isDefaultBilling?: boolean
  isDefaultShipping?: boolean
}

export type TGetMyAddresses = {
  meta: {
    page: number
    limit: number
    total: number
  }
  result: TAddress[]
}

export type TAddressQuery = {
  page?: number
  limit?: number
}

