"use client"

import Image from "next/image"
import { Star, Flame, Plus, Clock } from "lucide-react"
import type { FoodItem, Restaurant } from "@/lib/data"
import { useCartStore } from "@/lib/cart-store"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

interface FoodCardProps {
  item: FoodItem
  restaurant: Restaurant
  onClick?: () => void
}

export function FoodCard({ item, restaurant, onClick }: FoodCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const cartItems = useCartStore((state) => state.items)
  const currentRestaurant = useCartStore((state) => state.restaurant)
  
  const cartItem = cartItems.find((i) => i.id === item.id)
  const quantityInCart = cartItem?.quantity || 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    
    if (!item.isAvailable || item.stock <= 0) {
      toast.error("This item is currently unavailable")
      return
    }

    // Check if adding from different restaurant
    if (currentRestaurant && currentRestaurant.id !== restaurant.id) {
      toast.warning("Adding from a different restaurant will clear your cart", {
        action: {
          label: "Continue",
          onClick: () => {
            addItem(item, restaurant)
            toast.success(`${item.name} added to cart`)
          },
        },
      })
      return
    }

    addItem(item, restaurant)
    toast.success(`${item.name} added to cart`)
  }

  return (
    <div
      className={cn(
        "group bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer",
        !item.isAvailable && "opacity-60"
      )}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-36 sm:h-40 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {!item.isAvailable && (
            <span className="px-2 py-0.5 bg-foreground/80 text-background text-[9px] font-bold uppercase tracking-wide rounded-full">
              Unavailable
            </span>
          )}
          {item.isPopular && item.isAvailable && (
            <span className="px-2 py-0.5 bg-accent text-accent-foreground text-[9px] font-bold uppercase tracking-wide rounded-full">
              Popular
            </span>
          )}
          {item.isSpicy && item.isAvailable && (
            <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-bold uppercase tracking-wide rounded-full flex items-center gap-0.5">
              <Flame className="w-2.5 h-2.5" />
              Spicy
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 bg-card/95 backdrop-blur-sm rounded-full">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-[11px] font-bold">{item.rating}</span>
        </div>

        {/* Quick Add Button */}
        {item.isAvailable && (
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="absolute bottom-2.5 right-2.5 h-8 w-8 rounded-full bg-primary text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity p-0"
          >
            <Plus className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <h3 className="font-serif font-bold text-base leading-tight line-clamp-1 mb-1">
          {item.name}
        </h3>

        <p className="text-muted-foreground text-xs line-clamp-2 mb-2.5 min-h-[32px]">
          {item.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-muted-foreground text-[11px] mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {item.prepTime}
          </span>
          {item.calories && <span>{item.calories}</span>}
        </div>

        {/* Price & Add */}
        <div className="flex items-center justify-between">
          <p className="font-serif text-lg font-bold">
            ৳{item.price}
          </p>

          {item.isAvailable ? (
            <Button
              size="sm"
              variant={quantityInCart > 0 ? "default" : "outline"}
              onClick={handleAddToCart}
              className="h-8 rounded-lg text-xs gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              {quantityInCart > 0 ? `Add (${quantityInCart})` : "Add"}
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">Unavailable</span>
          )}
        </div>
      </div>
    </div>
  )
}
