"use client"

import { cn } from "@/lib/utils"

const cuisines = [
  { id: "all", label: "All", icon: "🌟" },
  { id: "biryani", label: "Biryani", icon: "🍛" },
  { id: "burger", label: "Burger", icon: "🍔" },
  { id: "pizza", label: "Pizza", icon: "🍕" },
  { id: "chinese", label: "Chinese", icon: "🥡" },
  { id: "bengali", label: "Bengali", icon: "🍚" },
  { id: "fast-food", label: "Fast Food", icon: "🍟" },
  { id: "south-indian", label: "South Indian", icon: "🥘" },
  { id: "thai", label: "Thai", icon: "🍜" },
]

interface CuisineFilterProps {
  selected: string
  onSelect: (cuisine: string) => void
}

export function CuisineFilter({ selected, onSelect }: CuisineFilterProps) {
  return (
    <section className="py-4 border-b border-border bg-background/50 backdrop-blur-sm sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine.id}
              onClick={() => onSelect(cuisine.id)}
              className={cn(
                "flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-medium transition-all",
                selected === cuisine.id
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-foreground border-border hover:border-accent hover:text-accent"
              )}
            >
              <span className="text-base">{cuisine.icon}</span>
              <span>{cuisine.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
