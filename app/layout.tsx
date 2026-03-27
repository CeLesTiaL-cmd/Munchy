import type { Metadata, Viewport } from 'next'
import { Outfit, Fraunces } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const fraunces = Fraunces({ 
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Munchy - Premium Food Delivery | Chittagong',
  description: 'Order from Chittagong\'s finest restaurants. Fast delivery, delicious food.',
  keywords: ['food delivery', 'Chittagong', 'restaurant', 'order food', 'Munchy'],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ff6b35',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        <Toaster 
          position="bottom-center" 
          richColors 
          toastOptions={{
            style: {
              borderRadius: '100px',
              padding: '12px 20px',
            }
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
