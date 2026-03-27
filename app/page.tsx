"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PromoCarousel } from "@/components/promo-carousel"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantCard } from "@/components/restaurant-card"
import { restaurants } from "@/lib/data"

export default function HomePage() {
  const [selectedCuisine, setSelectedCuisine] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants]

    // Filter by cuisine
    if (selectedCuisine !== "all") {
      result = result.filter((r) =>
        r.cuisine.some((c) =>
          c.toLowerCase().includes(selectedCuisine.replace("-", " "))
        )
      )
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.cuisine.some((c) => c.toLowerCase().includes(query)) ||
          r.area.toLowerCase().includes(query)
      )
    }

    // Sort: Open restaurants first, then by rating
    result.sort((a, b) => {
      if (a.isOpen !== b.isOpen) return a.isOpen ? -1 : 1
      return b.rating - a.rating
    })

    return result
  }, [selectedCuisine, searchQuery])

  const featuredRestaurants = useMemo(
    () => restaurants.filter((r) => r.isFeatured && r.isOpen).slice(0, 4),
    []
  )

  return (
    <div className="min-h-screen bg-background">
      <Header
        showSearch
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <Hero />
      
      <PromoCarousel />

      <CuisineFilter selected={selectedCuisine} onSelect={setSelectedCuisine} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Featured Section */}
        {selectedCuisine === "all" && !searchQuery && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl sm:text-2xl font-bold">
                Featured Restaurants
              </h2>
              <span className="text-sm text-muted-foreground">
                {featuredRestaurants.length} places
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredRestaurants.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}

        {/* All Restaurants */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-xl sm:text-2xl font-bold">
              {selectedCuisine === "all"
                ? "All Restaurants"
                : `${selectedCuisine.charAt(0).toUpperCase() + selectedCuisine.slice(1).replace("-", " ")} Restaurants`}
            </h2>
            <span className="text-sm text-muted-foreground">
              {filteredRestaurants.length} places
            </span>
          </div>

          {filteredRestaurants.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="font-semibold text-lg mb-2">No restaurants found</h3>
              <p className="text-muted-foreground text-sm">
                Try a different search or category
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRestaurants.map((restaurant, index) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  index={index}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍔</span>
              <span className="font-serif font-black text-xl">Munchy</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium Food Delivery in Chittagong
            </p>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Munchy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
