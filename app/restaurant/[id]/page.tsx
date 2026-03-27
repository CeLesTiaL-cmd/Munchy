"use client"

import { use, useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Star, Clock, Bike, MapPin, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FoodCard } from "@/components/food-card"
import { FoodDetailSheet } from "@/components/food-detail-sheet"
import { getRestaurantById, getFoodsByRestaurant, getCategoriesForRestaurant } from "@/lib/data"
import type { FoodItem } from "@/lib/data"
import { useCartStore } from "@/lib/cart-store"
import { cn } from "@/lib/utils"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function RestaurantPage({ params }: PageProps) {
  const { id } = use(params)
  const restaurant = getRestaurantById(id)
  const foods = getFoodsByRestaurant(id)
  const categories = getCategoriesForRestaurant(id)

  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const itemCount = useCartStore((state) => state.getItemCount())
  const cartTotal = useCartStore((state) => state.getTotal())
  const cartRestaurant = useCartStore((state) => state.restaurant)

  if (!restaurant) {
    notFound()
  }

  const filteredFoods = useMemo(() => {
    if (selectedCategory === "all") return foods
    return foods.filter((f) => f.category === selectedCategory)
  }, [foods, selectedCategory])

  // Group foods by category for "all" view
  const groupedFoods = useMemo(() => {
    if (selectedCategory !== "all") {
      return [{ category: selectedCategory, items: filteredFoods }]
    }
    return categories.map((cat) => ({
      category: cat,
      items: foods.filter((f) => f.category === cat),
    }))
  }, [selectedCategory, categories, foods, filteredFoods])

  const handleFoodClick = (food: FoodItem) => {
    setSelectedFood(food)
    setSheetOpen(true)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with back button */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm">Back</span>
            </Link>

            <Link href="/cart">
              <Button 
                variant="default" 
                size="sm" 
                className="relative bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl gap-2 px-4"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Restaurant Hero */}
      <section className="relative">
        <div className="relative h-48 sm:h-64">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 -mt-16">
          <div className="bg-card rounded-2xl border border-border shadow-lg p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              {/* Logo */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-border shadow-md flex-shrink-0">
                <Image
                  src={restaurant.logo}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-black mb-1">
                      {restaurant.name}
                    </h1>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-secondary rounded-full">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold">{restaurant.rating}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({restaurant.reviewCount.toLocaleString()} reviews)
                      </span>
                    </div>
                  </div>

                  {!restaurant.isOpen && (
                    <span className="px-3 py-1 bg-foreground text-background text-xs font-bold rounded-full">
                      Closed
                    </span>
                  )}
                  {restaurant.discount && restaurant.isOpen && (
                    <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                      {restaurant.discount}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                  {restaurant.description}
                </p>

                {/* Cuisine tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {restaurant.cuisine.map((c) => (
                    <span
                      key={c}
                      className="px-2 py-0.5 bg-secondary text-secondary-foreground text-[11px] font-medium rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {restaurant.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bike className="w-4 h-4" />
                    {restaurant.deliveryFee === 0 ? "Free Delivery" : `৳${restaurant.deliveryFee} delivery`}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {restaurant.area}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-14 z-40 bg-background/95 backdrop-blur-sm border-b border-border py-3 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              All ({foods.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {cat} ({foods.filter((f) => f.category === cat).length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {groupedFoods.map((group) => (
          <section key={group.category} className="mb-8">
            <h2 className="font-serif text-xl font-bold mb-4">{group.category}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {group.items.map((food) => (
                <FoodCard
                  key={food.id}
                  item={food}
                  restaurant={restaurant}
                  onClick={() => handleFoodClick(food)}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Floating Cart Bar */}
      {itemCount > 0 && cartRestaurant?.id === restaurant.id && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-lg border-t border-border z-50">
          <div className="max-w-7xl mx-auto">
            <Link href="/cart">
              <Button className="w-full rounded-xl py-6 bg-primary hover:bg-primary/90 text-primary-foreground justify-between">
                <span className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-semibold">{itemCount} item{itemCount > 1 ? "s" : ""}</span>
                </span>
                <span className="font-serif font-bold text-lg">৳{cartTotal.toFixed(0)}</span>
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Food Detail Sheet */}
      <FoodDetailSheet
        item={selectedFood}
        restaurant={restaurant}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />
    </div>
  )
}
