import ProductCard from "@/components/shared/product-card/ProductCard"
import type { IProduct } from "@/types/product"

interface ShopProductCardProps {
  productData: IProduct
}

export default function ShopProductCard({ productData }: ShopProductCardProps) {
  return <ProductCard product={productData} variant="shop" />
}
