"use client"

import CategorySidebar from "./CategorySidebar"
import FloatingEdgeBar from "../../shared/floatingEdgeBar/FloatingEdgeBar"
import HomepagePopup from "./HomePagePopup"
import BannerSlider from "./BannerSlider"
import CategoryRail from "./CategoryRail"
import MobileBottomNav from "../../shared/navbar/MobileBottomNav"
import Discount from "./Discount"
import WhyChooseDressen from "./WhyChooseDressen"
import DeliveryAndSizeChart from "./DeliveryAndSizeChart"
import { Suspense } from "react"
import CategoryRailFallback from "@/components/fallback/home/CategoryRailFallback"
import SectionHeader from "./SectionHeader"
import FeaturedProductCards from "./FeaturedProductsCard"
import FeaturedProductCardsFallback from "@/components/fallback/home/FeaturedProductCardsFallback"
import NewArrival from "./NewArrival"
import BestSeller from "./BestSeller"

export default function ClientHome() {
  return (
    <main className="w-full bg-white">
      <HomepagePopup />

      {/* Hero */}
      <section className="mx-auto mt-4 w-full max-w-7xl px-2 sm:px-3 lg:px-4">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 md:col-span-3 lg:col-span-2">
            <CategorySidebar />
          </div>
          <div className="col-span-12 md:col-span-9 lg:col-span-10">
            <BannerSlider />
          </div>
          <div className="hidden items-center justify-center lg:col-span-2 lg:flex">
            <FloatingEdgeBar />
          </div>
        </div>
      </section>

      {/* FEATURED  */}
      <section className="mt-4">
        <SectionHeader
          left={{ label: "FEATURED", href: "/shop?isFeatured=true" }}
          right={{ label: "More...", href: "/shop?isFeatured=true" }}
        />
        <Suspense fallback={<CategoryRailFallback />}>
          <CategoryRail />
        </Suspense>
        <div className="mt-3">
          <Suspense fallback={<FeaturedProductCardsFallback />}>
            <FeaturedProductCards />
          </Suspense>
        </div>
      </section>

      {/* NEW ARRIVAL */}
      <section className="mt-6">
        <SectionHeader
          left={{
            label: "NEW ARRIVALS",
            href: "/shop?isNewArrival=true",
          }}
          right={{
            label: "More...",
            href: "/shop?isNewArrival=true",
          }}
        />
        <div className="mt-3">
          <NewArrival />
        </div>
      </section>

      {/* BEST SELLER */}
      <section className="mt-6">
        <SectionHeader
          left={{ label: "BEST SELLER", href: "/shop?isBestSeller=true" }}
          right={{ label: "More...", href: "/shop?isBestSeller=true" }}
        />
        <div className="mt-3">
          <BestSeller />
        </div>
      </section>

      {/*  DISCOUNTED */}
      <section className="mt-6">
        <SectionHeader
          left={{
            label: "DISCOUNTED",
            href: "/shop?isDiscounted=true",
          }}
          right={{ label: "More...", href: "/shop?isDiscounted=true" }}
        />
        <div className="mt-3">
          <Discount />
        </div>
      </section>

      <section className="mt-6">
        <WhyChooseDressen />
      </section>
      <section className="my-6">
        <DeliveryAndSizeChart />
      </section>

      <MobileBottomNav />
    </main>
  )
}
