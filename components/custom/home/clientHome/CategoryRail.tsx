"use client"

import { useCallback, useMemo, useRef } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { useGetAllCategoriesQuery } from "@/redux/features/category/categoryApi"
import CategoryRailFallback from "@/components/fallback/home/CategoryRailFallback"

type UICategory = {
  id: string
  slug: string
  label: string
  image?: string
}

export default function CategoryRail() {
  const router = useRouter()
  const pathname = usePathname()
  const search = useSearchParams()
  const currentCategory = search.get("category") ?? ""
  const railRef = useRef<HTMLDivElement>(null)

  const {
    data: categories,
    isLoading,
    isFetching,
    isError,
    isSuccess,
  } = useGetAllCategoriesQuery({
    page: 1,
    limit: 15,
    isFeatured: true,
    status: "ACTIVE",
    sortBy: "displayOrder",
    sortOrder: "asc",
  })

  const cats = useMemo<UICategory[]>(() => {
    if (!categories?.result) return []
    return categories.result
      .slice()
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
      .map((c) => ({
        id: c.id,
        slug: c.slug,
        label: c.name,
        image: c.image,
      }))
  }, [categories])

  const setCategory = useCallback(
    (cat?: UICategory) => {
      const params = new URLSearchParams(search.toString())
      if (!cat) {
        params.delete("category")
      } else {
        params.set("category", cat.slug || cat.id)
      }
      router.push(`${pathname}?${params.toString()}`, {
        scroll: false,
      })
    },
    [router, pathname, search]
  )

  const scrollBy = useCallback((dx: number) => {
    if (railRef.current) {
      railRef.current.scrollBy({ left: dx, behavior: "smooth" })
    }
  }, [])

  if ((isFetching && !categories) || (isLoading && !categories))
    return <CategoryRailFallback />

  if (isError && !categories) {
    return (
      <div className="flex h-16 items-center justify-center rounded-lg border border-red-100 bg-red-50 sm:h-20">
        <p className="text-sm font-medium text-red-600">
          Unable to load categories. Please try again.
        </p>
      </div>
    )
  }

  return (
    <section className="w-full">
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 md:text-xl">
            Browse by Category
          </h3>
          <p className="text-xs text-gray-500 md:text-sm">
            Explore our curated collection of featured categories
          </p>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => scrollBy(-280)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all hover:scale-105 hover:bg-gray-50 active:scale-95"
            aria-label="Previous categories"
          >
            ‹
          </button>
          <button
            onClick={() => scrollBy(280)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition-all hover:scale-105 hover:bg-gray-50 active:scale-95"
            aria-label="Next categories"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="scrollbar-hide md:scrollbar-default flex items-center gap-3 overflow-x-auto scroll-smooth px-1 py-2"
      >
        <button
          onClick={() => setCategory(undefined)}
          className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium whitespace-nowrap shadow-xs transition-all ${
            !currentCategory
              ? "scale-[1.02] border-primary bg-primary text-white shadow-md"
              : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50"
          }`}
          aria-pressed={!currentCategory}
        >
          <span>All Categories</span>
        </button>

        {cats.map((c) => {
          const isSelected =
            currentCategory === c.slug || currentCategory === c.id
          return (
            <button
              key={c.id}
              onClick={() => setCategory(c)}
              className={`flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium whitespace-nowrap shadow-xs transition-all ${
                isSelected
                  ? "scale-[1.02] border-primary bg-primary text-white shadow-md"
                  : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50"
              }`}
              aria-pressed={isSelected}
            >
              {c.image ? (
                <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full bg-gray-100">
                  <Image
                    src={c.image}
                    alt={c.label}
                    fill
                    className="object-cover"
                    sizes="20px"
                  />
                </div>
              ) : null}
              <span>{c.label}</span>
            </button>
          )
        })}

        {isSuccess && cats.length === 0 && (
          <span className="flex items-center px-2 text-sm text-gray-500 italic">
            No categories available.
          </span>
        )}
      </div>
    </section>
  )
}
