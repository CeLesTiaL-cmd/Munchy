"use client"

import Link from "next/link"
import { Search, ShoppingBag, MapPin, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface HeaderProps {
  showSearch?: boolean
  onSearchChange?: (value: string) => void
  searchValue?: string
}

export function Header({ showSearch = false, onSearchChange, searchValue = "" }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const itemCount = useCartStore(state => state.getItemCount())

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🍔</span>
            <span className="font-serif font-black text-xl tracking-tight">Munchy</span>
          </Link>

          {/* Location (Desktop) */}
          <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 hover:bg-secondary transition-colors">
            <MapPin className="w-4 h-4 text-accent" />
            <div className="text-left">
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">Delivering to</p>
              <p className="text-sm font-semibold flex items-center gap-1">
                Agrabad, Chittagong
                <ChevronDown className="w-3 h-3 text-accent" />
              </p>
            </div>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {showSearch && (
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors md:hidden"
              >
                <Search className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
            
            {showSearch && (
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search restaurants..."
                  value={searchValue}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
                />
              </div>
            )}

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

            <button className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showSearch && searchOpen && (
          <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search restaurants..."
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                autoFocus
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
