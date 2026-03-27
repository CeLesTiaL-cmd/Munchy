"use client"

import { toast } from "sonner"
import { Moon, Gift, Truck, Clock, Sparkles, PartyPopper } from "lucide-react"

// Post-Eid / March seasonal promos
const promos = [
  {
    id: 1,
    title: "Eid Mubarak Special",
    subtitle: "Post-Eid celebration discount",
    code: "EID2026",
    icon: Moon,
    gradient: "from-emerald-700 via-green-800 to-teal-900",
    iconColor: "text-yellow-300",
  },
  {
    id: 2,
    title: "20% Off First Order",
    subtitle: "New customer welcome",
    code: "MUNCHY20",
    icon: Gift,
    gradient: "from-accent to-orange-700",
    iconColor: "text-yellow-200",
  },
  {
    id: 3,
    title: "Free Delivery",
    subtitle: "Orders above 800 taka",
    code: "Auto-applied",
    icon: Truck,
    gradient: "from-sky-700 to-blue-900",
    iconColor: "text-sky-200",
  },
  {
    id: 4,
    title: "Late Night Deal",
    subtitle: "9 PM to 2 AM special",
    code: "NIGHT15",
    icon: Clock,
    gradient: "from-indigo-700 to-purple-900",
    iconColor: "text-indigo-200",
  },
  {
    id: 5,
    title: "Family Feast",
    subtitle: "25% off orders 1500 taka+",
    code: "FAMILY25",
    icon: PartyPopper,
    gradient: "from-rose-700 to-pink-900",
    iconColor: "text-rose-200",
  },
]

export function PromoCarousel() {
  const handlePromoClick = (code: string) => {
    if (code === "Auto-applied") {
      toast.success("Free delivery is automatically applied for orders over 800 taka!")
    } else {
      navigator.clipboard.writeText(code)
      toast.success(`Code ${code} copied to clipboard!`)
    }
  }

  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <h2 className="font-semibold text-foreground">Today's Offers</h2>
        </div>

        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {promos.map((promo) => {
            const IconComponent = promo.icon
            return (
              <button
                key={promo.id}
                onClick={() => handlePromoClick(promo.code)}
                className={`group flex-shrink-0 relative w-[220px] sm:w-[260px] h-28 rounded-2xl overflow-hidden bg-gradient-to-br ${promo.gradient} text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]`}
              >
                {/* Animated icon - simplified */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-110">
                  <IconComponent className={`w-14 h-14 ${promo.iconColor} opacity-25 group-hover:opacity-40 transition-opacity duration-200`} />
                </div>
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-center px-4">
                  <p className="font-bold text-sm sm:text-base">{promo.title}</p>
                  <p className="text-xs text-white/70 mt-0.5">{promo.subtitle}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-xs font-bold px-2 py-0.5 bg-white/20 rounded-full">
                      {promo.code === "Auto-applied" ? promo.code : `Use: ${promo.code}`}
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
