"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Baby,
  ChevronDown,
  ChevronRight,
  Icon,
  Laptop,
  Shirt,
  ShoppingBag,
  Smartphone,
  Snowflake,
  Sun,
  Watch,
} from "lucide-react"
import { useGetAllCategoriesQuery } from "@/redux/features/category/categoryApi"
import CategorySidebarFallback from "@/components/fallback/home/CategorySidebarFallback"
import { TSubCategory } from "@/types/category"

import type { LucideIcon } from "lucide-react"

const categoryIcons: Record<string, LucideIcon> = {
  mens: Shirt,
  phone: Smartphone,
  "winter-collection": Snowflake,
  women: Shirt,
  kids: Baby,
  accessories: Watch,
  bag: ShoppingBag,
  laptop: Laptop,
  "summer-collection": Sun,
}

function getCategoryIcon(slug: string) {
  return categoryIcons[slug.toLowerCase()] ?? ShoppingBag
}

export default function CategorySidebar() {
  const {
    data: categories,
    isFetching,
    isLoading,
    isError,
    isSuccess,
  } = useGetAllCategoriesQuery({
    page: 1,
    limit: 9,
    isFeatured: true,
    status: "ACTIVE",
    sortBy: "displayOrder",
    sortOrder: "asc",
  })

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set()
  )

  const cats = isSuccess ? categories && categories.result : []

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId)
      } else {
        newSet.add(categoryId)
      }
      return newSet
    })
  }

  if (isFetching || isLoading) return <CategorySidebarFallback />

  if (isError)
    return (
      <div className="h-44 overflow-hidden rounded-lg border sm:h-56 md:h-64 lg:h-80 xl:h-96">
        <p className="p-4 text-sm text-red-500">
          Unable to loading categories!
        </p>
      </div>
    )

  return (
    <aside className="hidden md:col-span-3 md:block lg:col-span-2">
      <div className="h-44 overflow-hidden rounded-lg border sm:h-56 md:h-64 lg:h-80 xl:h-96">
        <div className="border-b bg-primary-background px-3 py-2 font-medium text-primary-foreground">
          Categories
        </div>
        <div className="h-full overflow-y-auto">
          <ul className="divide-y">
            {cats.map((c) => {
              const Icon = getCategoryIcon(c.slug)
              return (
                <li key={c.id} className="text-sm">
                  <div className="flex items-center justify-between px-3 py-2 hover:bg-gray-50">
                    <Link
                      href={`/shop?slug=${encodeURIComponent(c.slug)}`}
                      className="flex flex-1 gap-2"
                    >
                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className="shrink-0 text-muted-foreground"
                      />
                      <span>{c.name}</span>
                    </Link>
                    {c.children && c.children.length > 0 && (
                      <button
                        onClick={() => toggleCategory(c.id)}
                        className="rounded p-1 hover:bg-gray-200"
                        aria-label={`Toggle ${c.name} subcategories`}
                      >
                        {expandedCategories.has(c.id) ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronRight size={16} />
                        )}
                      </button>
                    )}
                  </div>
                  {c.children &&
                    c.children.length > 0 &&
                    expandedCategories.has(c.id) && (
                      <ul className="ml-4 border-l bg-gray-50">
                        {c.children.map((sc: TSubCategory) => (
                          <li key={`${sc.slug}`}>
                            <Link
                              href={`/shop?slug=${encodeURIComponent(c.slug)}&sub=${encodeURIComponent(sc.slug)}`}
                              className="block px-3 py-1.5 text-[13px] hover:bg-gray-100"
                            >
                              {sc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </aside>
  )
}
