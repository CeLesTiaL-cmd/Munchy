"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag, Tag, Check, Bike, Clock, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export default function CartPage() {
  const items = useCartStore((state) => state.items)
  const restaurant = useCartStore((state) => state.restaurant)
  const discount = useCartStore((state) => state.discount)
  const promoCode = useCartStore((state) => state.promoCode)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)
  const applyPromo = useCartStore((state) => state.applyPromo)
  const removePromo = useCartStore((state) => state.removePromo)
  const getSubtotal = useCartStore((state) => state.getSubtotal)
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee)
  const getTotal = useCartStore((state) => state.getTotal)

  const [promoInput, setPromoInput] = useState("")
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const subtotal = getSubtotal()
  const deliveryFee = getDeliveryFee()
  const total = getTotal()
  const discountAmount = (subtotal * discount) / 100

  const handleApplyPromo = () => {
    if (!promoInput.trim()) {
      toast.error("Please enter a promo code")
      return
    }
    const success = applyPromo(promoInput.trim())
    if (success) {
      toast.success(`Promo code applied! ${discount}% off`)
      setPromoInput("")
    } else {
      toast.error("Invalid promo code")
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
          <div className="max-w-3xl mx-auto px-4">
            <div className="flex items-center h-14">
              <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium text-sm">Back</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h1 className="font-serif text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground text-center mb-6 max-w-sm">
            Looks like you haven't added any items to your cart yet. Explore restaurants and find something delicious!
          </p>
          <Link href="/">
            <Button className="rounded-xl gap-2">
              Browse Restaurants
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-40">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Link href={restaurant ? `/restaurant/${restaurant.id}` : "/"} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm">Back</span>
            </Link>
            <h1 className="font-serif font-bold">Your Cart</h1>
            <button
              onClick={() => {
                clearCart()
                toast.success("Cart cleared")
              }}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Restaurant Info */}
        {restaurant && (
          <Link href={`/restaurant/${restaurant.id}`} className="block bg-card rounded-xl border border-border p-4 mb-6 hover:border-accent transition-colors">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={restaurant.logo}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold truncate">{restaurant.name}</h2>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {restaurant.deliveryTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bike className="w-3.5 h-3.5" />
                    {restaurant.area}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Cart Items */}
        <div className="space-y-3 mb-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-card rounded-xl border border-border p-4 flex gap-3"
            >
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {item.description}
                </p>
                <p className="font-serif font-bold text-accent mt-1">
                  ৳{item.price * item.quantity}
                </p>
              </div>

              <div className="flex flex-col items-end justify-between">
                {/* Remove button */}
                <button
                  onClick={() => {
                    removeItem(item.id)
                    toast.success("Item removed")
                  }}
                  className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                {/* Quantity control */}
                <div className="flex items-center gap-2 bg-secondary rounded-lg p-0.5">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add More Items */}
        {restaurant && (
          <Link
            href={`/restaurant/${restaurant.id}`}
            className="block text-center py-3 text-sm font-medium text-accent hover:underline mb-6"
          >
            + Add more items from {restaurant.name}
          </Link>
        )}

        {/* Promo Code */}
        <div className="bg-card rounded-xl border border-border p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-sm">Promo Code</span>
          </div>

          {promoCode ? (
            <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span className="font-medium text-green-600">{promoCode}</span>
                <span className="text-sm text-green-600/70">({discount}% off)</span>
              </div>
              <button
                onClick={() => {
                  removePromo()
                  toast.success("Promo code removed")
                }}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="flex-1 px-3 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleApplyPromo}
                className="rounded-lg"
              >
                Apply
              </Button>
            </div>
          )}

          <p className="text-xs text-muted-foreground mt-2">
            Try: MUNCHY20, NIGHT15, CTGFOOD
          </p>
        </div>
      </main>

      {/* Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-lg border-t border-border z-50">
        <div className="max-w-3xl mx-auto px-4 py-4">
          {/* Order Summary */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>৳{subtotal.toFixed(0)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount ({discount}%)</span>
                <span>-৳{discountAmount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className={cn(deliveryFee === 0 && "text-green-600")}>
                {deliveryFee === 0 ? "Free" : `৳${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
              <span>Total</span>
              <span className="font-serif text-accent">৳{total.toFixed(0)}</span>
            </div>
          </div>

          <Button
            className="w-full rounded-xl py-6 bg-accent hover:bg-accent/90 text-accent-foreground"
            onClick={() => setCheckoutOpen(true)}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        total={total}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={() => {
          clearCart()
          toast.success("Order placed successfully!")
        }}
      />
    </div>
  )
}

// Checkout Modal Component
function CheckoutModal({ 
  open,
  total, 
  onClose, 
  onSuccess 
}: { 
  open: boolean
  total: number
  onClose: () => void
  onSuccess: () => void 
}) {
  const [paymentMethod, setPaymentMethod] = useState("bkash")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  const paymentMethods = [
    { id: "bkash", name: "bKash", icon: "B" },
    { id: "nagad", name: "Nagad", icon: "N" },
    { id: "card", name: "Card", icon: "C" },
    { id: "cod", name: "Cash on Delivery", icon: "$" },
  ]

  const handlePay = () => {
    if (!phone.trim()) {
      toast.error("Please enter your phone number")
      return
    }
    if (!address.trim()) {
      toast.error("Please enter your delivery address")
      return
    }

    setProcessing(true)
    // Simulate payment
    setTimeout(() => {
      setProcessing(false)
      setSuccess(true)
      setTimeout(() => {
        onSuccess()
        onClose()
      }, 2000)
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-3xl p-6">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl font-bold">
            {success ? "Order Placed!" : "Complete Payment"}
          </DialogTitle>
          <DialogDescription>
            {success ? "Your order is being prepared" : "Fast, secure checkout"}
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-muted-foreground">
              Your food is being prepared with love.<br />
              Estimated delivery: 25-35 minutes.
            </p>
          </div>
        ) : (
          <>
            {/* Payment Methods */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-3 rounded-xl border transition-colors",
                    paymentMethod === method.id
                      ? "border-accent bg-accent/10"
                      : "border-border bg-secondary hover:border-accent"
                  )}
                >
                  <span className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-bold">{method.icon}</span>
                  <span className="text-xs font-medium">{method.name}</span>
                </button>
              ))}
            </div>

            {/* Phone Input */}
            <input
              type="tel"
              placeholder="Phone number (01XXXXXXXXX)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 bg-secondary rounded-xl mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            />

            {/* Address Input */}
            <textarea
              placeholder="Delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 bg-secondary rounded-xl mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
            />

            {/* Total */}
            <div className="flex justify-between items-center p-4 bg-green-500/10 border border-green-500/20 rounded-xl mb-4">
              <span className="text-sm text-muted-foreground">Amount to pay</span>
              <span className="font-serif text-xl font-black">৳{total.toFixed(0)}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                className="flex-[2] rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handlePay}
                disabled={processing}
              >
                {processing ? "Processing..." : "Pay Now"}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
