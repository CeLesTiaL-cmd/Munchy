"use client"

import Image from "next/image"
import { X, Star, Flame, Clock, Zap, Plus, Minus } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import type { FoodItem, Restaurant } from "@/lib/data"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"
import { useState } from "react"

interface FoodDetailSheetProps {
  item: FoodItem | null
  restaurant: Restaurant | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FoodDetailSheet({ item, restaurant, open, onOpenChange }: FoodDetailSheetProps) {
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const currentRestaurant = useCartStore((state) => state.restaurant)

  if (!item || !restaurant) return null

  const handleAddToCart = () => {
    if (!item.isAvailable) {
      toast.error("This item is currently unavailable")
      return
    }

    // Check if adding from different restaurant
    if (currentRestaurant && currentRestaurant.id !== restaurant.id) {
      toast.warning("This will replace items from another restaurant", {
        action: {
          label: "Continue",
          onClick: () => {
            for (let i = 0; i < quantity; i++) {
              addItem(item, restaurant)
            }
            toast.success(`${quantity}x ${item.name} added to cart`)
            setQuantity(1)
            onOpenChange(false)
          },
        },
      })
      return
    }

    for (let i = 0; i < quantity; i++) {
      addItem(item, restaurant)
    }
    toast.success(`${quantity}x ${item.name} added to cart`)
    setQuantity(1)
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-foreground/50 text-background flex items-center justify-center hover:bg-foreground/70 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="relative h-52 sm:h-64">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[calc(85vh-208px)] sm:max-h-[calc(85vh-256px)]">
          <SheetHeader className="text-left mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-1">
              {item.category}
            </p>
            <SheetTitle className="font-serif text-2xl sm:text-3xl font-black">
              {item.name}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Details and ordering options for {item.name}
            </SheetDescription>
          </SheetHeader>

          {/* Meta tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {item.rating}
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs font-medium">
              <Clock className="w-3.5 h-3.5" />
              {item.prepTime}
            </span>
            {item.calories && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary rounded-full text-xs font-medium">
                <Zap className="w-3.5 h-3.5" />
                {item.calories}
              </span>
            )}
            {item.isSpicy && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 text-red-600 rounded-full text-xs font-medium">
                <Flame className="w-3.5 h-3.5" />
                {item.spiceLevel || "Spicy"}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-5">
            {item.description}
          </p>

          {/* Info Grid */}
          {item.ingredients && (
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-secondary rounded-xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                  Ingredients
                </p>
                <p className="text-sm font-medium line-clamp-2">{item.ingredients}</p>
              </div>
              <div className="bg-secondary rounded-xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                  Stock
                </p>
                <p className="text-sm font-medium">
                  {item.stock > 10 ? "In Stock" : item.stock > 0 ? `Only ${item.stock} left` : "Out of Stock"}
                </p>
              </div>
            </div>
          )}

          {/* Add to Cart Section */}
          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <p className="font-serif text-3xl font-black">৳{item.price * quantity}</p>

            <div className="flex items-center gap-3 ml-auto">
              {/* Quantity Selector */}
              <div className="flex items-center gap-2 bg-secondary rounded-xl p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-background transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(item.stock, quantity + 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-background transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={!item.isAvailable || item.stock <= 0}
                className="rounded-xl px-6 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
