"use client"

import Image from "next/image"
import { Sparkles, Moon, Star } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* Background Image - optimized with priority loading */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80"
          alt="Food background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary" />
      </div>

      {/* Simplified decorative elements - reduced blur for performance */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent/15 blur-2xl animate-pulse-soft" />
      <div className="absolute -left-20 -bottom-20 w-60 h-60 rounded-full bg-green-500/10 blur-2xl animate-pulse-soft animation-delay-400" />
      
      {/* Floating celebration icons - reduced count for performance */}
      <div className="absolute right-[10%] top-[20%] text-accent/30 animate-float">
        <Moon className="w-7 h-7" />
      </div>
      <div className="absolute right-[20%] top-[12%] text-yellow-400/25 animate-float-reverse animation-delay-200">
        <Star className="w-5 h-5" />
      </div>
      <div className="absolute right-[8%] bottom-[35%] text-accent/25 animate-sparkle animation-delay-600">
        <Sparkles className="w-8 h-8" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
        <div className="max-w-2xl">
          {/* Eid Mubarak badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-accent/20 border border-green-500/30 rounded-full mb-5 animate-fade-in">
            <Moon className="w-4 h-4 text-green-300" />
            <span className="text-green-300 text-xs font-semibold uppercase tracking-wider">
              Post-Eid Special Offers
            </span>
            <Sparkles className="w-4 h-4 text-accent" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-3 animate-fade-in">
            Chittagong's{" "}
            <span className="text-accent relative">
              Finest
              <span className="absolute -right-6 -top-2 animate-sparkle animation-delay-600">
                <Sparkles className="w-5 h-5 text-yellow-400" />
              </span>
            </span>
            <br />
            Restaurants
          </h1>

          {/* The quote */}
          <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-accent/90 italic mb-4 animate-fade-in animation-delay-200">
            "Food that fuels your cravings"
          </p>

          <p className="text-base sm:text-lg text-primary-foreground/70 max-w-lg mb-8 animate-fade-in animation-delay-400">
            Order from the best local restaurants with fast delivery. Fresh food, straight to your door.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-6 sm:gap-10 animate-fade-in animation-delay-600">
            <div className="group cursor-default">
              <p className="font-serif text-2xl sm:text-3xl font-bold text-accent transition-transform duration-200 group-hover:scale-105">50+</p>
              <p className="text-xs sm:text-sm text-primary-foreground/60">Restaurants</p>
            </div>
            <div className="w-px h-10 bg-primary-foreground/20" />
            <div className="group cursor-default">
              <p className="font-serif text-2xl sm:text-3xl font-bold text-accent transition-transform duration-200 group-hover:scale-105">25-40</p>
              <p className="text-xs sm:text-sm text-primary-foreground/60">Min Delivery</p>
            </div>
            <div className="w-px h-10 bg-primary-foreground/20" />
            <div className="group cursor-default">
              <p className="font-serif text-2xl sm:text-3xl font-bold text-accent transition-transform duration-200 group-hover:scale-105">4.8</p>
              <p className="text-xs sm:text-sm text-primary-foreground/60">Avg Rating</p>
            </div>
          </div>
        </div>

        {/* Decorative food image on right - only on larger screens */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/15 rounded-full blur-2xl scale-110 animate-pulse-soft" />
            <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl animate-float">
              <Image
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80"
                alt="Delicious biryani"
                fill
                className="object-cover"
              />
            </div>
            {/* Small floating dish */}
            <div className="absolute -left-16 top-10 w-24 h-24 rounded-full overflow-hidden border-2 border-accent/20 shadow-xl animate-float-reverse animation-delay-400">
              <Image
                src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&q=80"
                alt="Curry"
                fill
                className="object-cover"
              />
            </div>
            {/* Another small dish */}
            <div className="absolute -right-8 bottom-0 w-20 h-20 rounded-full overflow-hidden border-2 border-green-500/20 shadow-xl animate-float animation-delay-600">
              <Image
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80"
                alt="Naan"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
