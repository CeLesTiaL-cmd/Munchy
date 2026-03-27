"use client"

import Link from "next/link"
import Image from "next/image"
import { Star, Clock, Bike } from "lucide-react"
import type { Restaurant } from "@/lib/data"
import { cn } from "@/lib/utils"

interface RestaurantCardProps {
  restaurant: Restaurant
  index?: number
}

export function RestaurantCard({ restaurant, index = 0 }: RestaurantCardProps) {
  return (
    <Link 
      href={`/restaurant/${restaurant.id}`}
      className={cn(
        "group block bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200",
        !restaurant.isOpen && "opacity-60"
      )}
    >
      {/* Image */}
      <div className="relative h-40 sm:h-44 overflow-hidden">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {!restaurant.isOpen && (
            <span className="px-2.5 py-1 bg-foreground/80 backdrop-blur-sm text-background text-[10px] font-bold uppercase tracking-wide rounded-full">
              Closed
            </span>
          )}
          {restaurant.discount && restaurant.isOpen && (
            <span className="px-2.5 py-1 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wide rounded-full">
              {restaurant.discount}
            </span>
          )}
          {restaurant.isFeatured && restaurant.isOpen && !restaurant.discount && (
            <span className="px-2.5 py-1 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wide rounded-full">
              Featured
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-card/95 backdrop-blur-sm rounded-full">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold">{restaurant.rating}</span>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif font-bold text-lg leading-tight line-clamp-1 group-hover:text-accent transition-colors">
            {restaurant.name}
          </h3>
        </div>

        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
          {restaurant.description}
        </p>

        {/* Cuisine Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {restaurant.cuisine.slice(0, 3).map((c) => (
            <span 
              key={c} 
              className="px-2 py-0.5 bg-secondary text-secondary-foreground text-[11px] font-medium rounded-full"
            >
              {c}
            </span>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-muted-foreground text-xs">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {restaurant.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <Bike className="w-3.5 h-3.5" />
            {restaurant.deliveryFee === 0 ? 'Free' : `৳${restaurant.deliveryFee}`}
          </span>
          <span className="text-muted-foreground/70">
            Min ৳{restaurant.minOrder}
          </span>
        </div>
      </div>
    </Link>
  )
}
