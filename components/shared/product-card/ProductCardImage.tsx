"use client"

import Image from "next/image"
import { useState } from "react"

interface ProductCardImageProps {
  src?: string
  alt: string
  sizes: string
  className?: string
}

export default function ProductCardImage({
  src,
  alt,
  sizes,
  className,
}: ProductCardImageProps) {
  const [imageSrc, setImageSrc] = useState(src || "/product-placeholder.svg")

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={imageSrc.startsWith("http")}
      onError={() => setImageSrc("/product-placeholder.svg")}
      className={className}
    />
  )
}
