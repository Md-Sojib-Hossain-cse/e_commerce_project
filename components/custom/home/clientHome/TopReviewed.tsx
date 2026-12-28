"use client"

import { memo, useMemo } from "react"
import { motion } from "framer-motion"
import ProductCard, {
  ProductCardSkeleton,
} from "@/components/shared/product-card/ProductCard"
import type { IProduct } from "@/types/product"

type Props = {
  data?: IProduct[]
  loading?: boolean
  error?: boolean
  title?: string
  limit?: number
}

function TopReviewedImpl({
  data = [],
  loading = false,
  error = false,
  title = "Top Reviewed Products",
  limit = 6,
}: Props) {
  const products = useMemo(
    () =>
      data
        .filter((product) => {
          const rating = product.averageRating ?? product.rating
          return (
            typeof rating === "number" &&
            Number.isFinite(rating) &&
            rating > 0 &&
            rating <= 5
          )
        })
        .sort(
          (first, second) =>
            (second.averageRating ?? second.rating ?? 0) -
            (first.averageRating ?? first.rating ?? 0)
        )
        .slice(0, limit),
    [data, limit]
  )

  if (loading) {
    return (
      <section aria-label={title} className="mx-auto w-full max-w-7xl px-3">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {Array.from({ length: limit }).map((_, index) => (
            <ProductCardSkeleton key={index} variant="top-reviewed" />
          ))}
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <p
        role="status"
        className="py-8 text-center text-sm text-primary-background/70"
      >
        Top reviewed products could not be loaded.
      </p>
    )
  }

  if (products.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-primary-background/70">
        No reviewed products are available right now.
      </p>
    )
  }

  return (
    <section aria-label={title} className="mx-auto w-full max-w-7xl px-3">
      <motion.div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.06, duration: 0.25 },
          },
        }}
      >
        {products.map((product) => (
          <motion.div
            key={product._id}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="h-full"
          >
            <ProductCard product={product} variant="top-reviewed" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

const TopReviewed = memo(TopReviewedImpl)
export default TopReviewed
