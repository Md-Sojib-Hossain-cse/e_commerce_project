"use client"

import { demoProducts } from "@/data/demoData"
import ProductCard from "@/components/shared/product-card/ProductCard"

const RelatedProduct = () => (
  <section
    aria-labelledby="related-products-heading"
    className="space-y-3 py-4 md:space-y-4 md:py-5 lg:space-y-5 lg:py-6"
  >
    <h3
      id="related-products-heading"
      className="font-semibold md:text-lg lg:text-xl"
    >
      Related Products
    </h3>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6">
      {demoProducts.slice(0, 4).map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          variant="related"
          showAddToCart={false}
        />
      ))}
    </div>
  </section>
)

export default RelatedProduct
