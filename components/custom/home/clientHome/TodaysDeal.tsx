"use client"

import { IProduct } from "@/types/product"
import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/product-card/ProductCard"

type RemoteImage = string | { url?: string } | null | undefined

type RemoteProduct = {
  _id?: string
  id?: string
  slug?: string
  name?: string
  title?: string
  label?: string
  featuredImg?: string
  gallery?: string[]
  image?: RemoteImage
  images?: Array<string | { url?: string }>
  thumbnail?: string
  price?:
    | number
    | string
    | {
        regular?: number | string
        sale?: number | string
      }
  mrp?: number | string
  oldPrice?: number | string
  offerPrice?: number | string
  discountPrice?: number | string
  currentPrice?: number | string
  [key: string]: unknown
  productInfo?: {
    // ✅ Added this for IProduct compatibility
    price?: number | string
    salePrice?: number | string
  }
  description?: {
    // ✅ Added this for IProduct compatibility
    name?: string
  }
}

type UProduct = {
  id: string
  title: string
  image: string
  mrp?: number | null
  sale?: number | null
}

type Props = {
  title?: string
  useQuery?: () => { data?: IProduct[]; isLoading: boolean; error?: unknown }
  fallback?: RemoteProduct[]
}

export const FALLBACK: RemoteProduct[] = [
  {
    _id: "5f1",
    name: "Portable Chair",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 1800,
    offerPrice: 1500,
  },
  {
    _id: "6f2",
    name: "Summer T-Shirt",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 900,
    offerPrice: 700,
  },
  {
    _id: "7f3",
    name: "Casual Pants",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 1450,
    offerPrice: 1200,
  },
  {
    _id: "8f4",
    name: "Analog Watch",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 2200,
    offerPrice: 1800,
  },
  {
    _id: "9f5",
    name: "Smart Watch",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 2800,
    offerPrice: 2400,
  },
  {
    _id: "10f6",
    name: "Sneakers",
    image:
      "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
    mrp: 3200,
    offerPrice: 2700,
  },
]
// Type guards to distinguish between IProduct and RemoteProduct
const isIProduct = (p: RemoteProduct | IProduct): p is IProduct => {
  return "productInfo" in p && "description" in p
}

// Converts value to number, returns null if invalid
const toNumber = (v: unknown): number | null => {
  if (typeof v === "number" && Number.isFinite(v)) return v
  if (typeof v === "string") {
    const n = Number(v)
    return Number.isFinite(n) ? n : null
  }
  return null
}

// Picks product title from multiple possible fields
const pickTitle = (p: RemoteProduct | IProduct): string => {
  if (isIProduct(p)) {
    return p.description?.name || "Product"
  }

  // Handle RemoteProduct structure
  return (
    (typeof p.name === "string" ? p.name : undefined) ??
    (typeof p.title === "string" ? p.title : undefined) ??
    (typeof p.label === "string" ? p.label : undefined) ??
    "Product"
  )
}
const pickImage = (p: RemoteProduct | IProduct): string => {
  // For IProduct structure
  if (isIProduct(p)) {
    // Priority: featuredImg -> gallery[0] -> fallback
    if (typeof p.featuredImg === "string" && p.featuredImg.trim() !== "") {
      return p.featuredImg
    }
    if (
      Array.isArray(p.gallery) &&
      p.gallery.length > 0 &&
      typeof p.gallery[0] === "string"
    ) {
      return p.gallery[0]
    }
    return "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg"
  }

  // For RemoteProduct structure
  // Priority: featuredImg -> gallery[0] -> image -> thumbnail -> images[0] -> fallback
  if (typeof p.featuredImg === "string" && p.featuredImg.trim() !== "") {
    return p.featuredImg
  }

  if (
    Array.isArray(p.gallery) &&
    p.gallery.length > 0 &&
    typeof p.gallery[0] === "string"
  ) {
    return p.gallery[0]
  }

  const candidate: RemoteImage =
    p.image ??
    p.thumbnail ??
    (Array.isArray(p.images) ? p.images[0] : undefined)

  const asStr =
    typeof candidate === "string"
      ? candidate
      : candidate &&
          typeof candidate === "object" &&
          "url" in candidate &&
          typeof candidate.url === "string"
        ? candidate.url
        : undefined

  return asStr && asStr.trim() !== ""
    ? asStr.startsWith("/") || asStr.startsWith("http")
      ? asStr
      : `/${asStr}`
    : "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg"
}

// Picks MRP (regular price) from multiple possible fields
const pickMrp = (p: RemoteProduct | IProduct): number | null => {
  if (isIProduct(p)) {
    return toNumber(p.productInfo?.price)
  }

  // Handle RemoteProduct structure
  const fromNested =
    typeof p.price === "object" && p.price !== null && "regular" in p.price
      ? toNumber(p.price.regular)
      : null

  return (
    fromNested ??
    toNumber(p.mrp) ??
    (typeof p.price !== "object" ? toNumber(p.price) : null) ??
    toNumber(p.oldPrice)
  )
}

// Picks sale price from multiple possible fields
const pickSale = (p: RemoteProduct | IProduct): number | null => {
  if (isIProduct(p)) {
    return toNumber(p.productInfo?.salePrice)
  }

  // Handle RemoteProduct structure
  const fromNested =
    typeof p.price === "object" && p.price !== null && "sale" in p.price
      ? toNumber(p.price.sale)
      : null

  return (
    fromNested ??
    toNumber(p.offerPrice) ??
    toNumber(p.discountPrice) ??
    toNumber(p.currentPrice)
  )
}

// Normalizes product data to a consistent UProduct format
const normalizeProduct = (p: RemoteProduct | IProduct, i: number): UProduct => {
  const id = isIProduct(p)
    ? p._id
    : ((typeof p._id === "string" ? p._id : undefined) ??
      (typeof p.id === "string" ? p.id : undefined) ??
      (typeof p.slug === "string" ? p.slug : undefined) ??
      `idx-${i}`)

  const title = pickTitle(p)
  const image = pickImage(p)
  const mrp = pickMrp(p)
  const sale = pickSale(p)

  return { id: String(id), title, image, mrp, sale }
}

export default function TodaysDeal({
  title = "Featured Deals",
  fallback = FALLBACK,
}: Props) {
  const fetched = [
    {
      _id: "prod-001",
      id: "prod-001",
      slug: "portable-chair",
      name: "Portable Folding Chair",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 1800,
        sale: 1500,
      },
      mrp: 1800,
      offerPrice: 1500,
    },
    {
      _id: "prod-002",
      id: "prod-002",
      slug: "summer-t-shirt",
      name: "Men's Summer T-Shirt",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 900,
        sale: 700,
      },
      mrp: 900,
      offerPrice: 700,
    },
    {
      _id: "prod-003",
      id: "prod-003",
      slug: "casual-pants",
      name: "Casual Cotton Pants",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 1450,
        sale: 1200,
      },
      mrp: 1450,
      offerPrice: 1200,
    },
    {
      _id: "prod-004",
      id: "prod-004",
      slug: "analog-watch",
      name: "Classic Analog Watch",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 2200,
        sale: 1800,
      },
      mrp: 2200,
      offerPrice: 1800,
    },
    {
      _id: "prod-005",
      id: "prod-005",
      slug: "smart-watch",
      name: "Bluetooth Smart Watch",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 2800,
        sale: 2400,
      },
      mrp: 2800,
      offerPrice: 2400,
    },
    {
      _id: "prod-006",
      id: "prod-006",
      slug: "casual-sneakers",
      name: "Casual Sneakers",
      featuredImg:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      image:
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      gallery: [
        "https://res.cloudinary.com/dsxmcn2mq/image/upload/v1746041522/cld-sample-4.jpg",
      ],
      price: {
        regular: 3200,
        sale: 2700,
      },
      mrp: 3200,
      offerPrice: 2700,
    },
  ]
  const isLoading = false
  const error = null

  // Select data source: fetched data or fallback
  const source: (RemoteProduct | IProduct)[] =
    Array.isArray(fetched) && fetched.length > 0 ? fetched : fallback
  const items: UProduct[] = source.slice(0, 6).map(normalizeProduct)

  return (
    <section aria-label={title} className="w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-4 lg:px-6">
        {/* <h2 className="text-lg sm:text-xl font-semibold text-primary-background mb-3">
          {title}
        </h2> */}

        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} variant="todays-deal" />
            ))}
          </div>
        ) : error ? (
          <div className="py-12 text-center">
            <p className="text-secondary/60">Failed to load products</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  title: product.title,
                  image: product.image,
                  price: product.mrp ?? product.sale ?? 0,
                  salePrice: product.sale,
                }}
                variant="todays-deal"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
