"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, ShoppingCart, Minus, Plus } from "lucide-react"
import { CartButton } from "@/components/cart-button"
import { useCart } from "@/components/cart-context"

interface Product {
  id: number
  name: string
  description: string
  price: number
  discounted_price: number
  image_url: string
  category: number | null
  category_name: string
  stock: number
  discount_percentage: number
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [params_resolved, setParamsResolved] = useState<{ id: string } | null>(null)
  const { addToCart } = useCart()

  useEffect(() => {
    params.then((resolved) => setParamsResolved(resolved))
  }, [params])

  useEffect(() => {
    if (!params_resolved) return
    fetchProduct()
  }, [params_resolved])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/products/${params_resolved?.id}/`)
      if (response.ok) {
        const data = await response.json()
        setProduct({
          ...data,
          price: Number(data.price),
          discounted_price: Number(data.discounted_price),
          discount_percentage: Number(data.discount_percentage) || 0,
        })
      }
    } catch (error) {
      console.error("Error fetching product:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    addToCart({ ...product, quantity })
    setQuantity(1)
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <nav className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <Link href="/" className="text-2xl font-bold text-red-500">
              TechStore
            </Link>
          </div>
        </nav>
        <div className="text-center py-12 text-gray-400">Loading product...</div>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <nav className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <Link href="/" className="text-2xl font-bold text-red-500">
              TechStore
            </Link>
          </div>
        </nav>
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">Product not found</p>
          <Link href="/shop" className="text-red-500 hover:underline mt-4 inline-block">
            Back to shop
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-500">
            TechStore
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-red-500 transition">
              HOME
            </Link>
            <Link href="/shop" className="text-foreground hover:text-red-500 transition">
              SHOP
            </Link>
            <Link href="/about" className="text-foreground hover:text-red-500 transition">
              ABOUT
            </Link>
            <CartButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Back Button */}
        <Link href="/shop" className="flex items-center gap-2 text-red-500 hover:text-red-400 mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="border-2 border-red-500 rounded-lg overflow-hidden bg-slate-900 p-8 flex items-center justify-center">
            <img
              src={product.image_url || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-96 object-contain"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Category Badge */}
            {product.category_name && (
              <div className="inline-block bg-red-500/20 text-red-500 px-3 py-1 rounded-full text-sm font-semibold">
                {product.category_name}
              </div>
            )}

            {/* Product Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-white">{product.name}</h1>

            {/* Discount Badge */}
            {product.discount_percentage > 0 && (
              <div className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold text-lg w-fit">
                Save {Number(product.discount_percentage).toFixed(0)}%
              </div>
            )}

            {/* Price */}
            <div className="space-y-2">
              {product.discount_percentage > 0 ? (
                <>
                  <p className="text-gray-400 line-through text-lg">${product.price.toFixed(2)}</p>
                  <p className="text-4xl font-bold text-red-500">${product.discounted_price.toFixed(2)}</p>
                </>
              ) : (
                <p className="text-4xl font-bold text-white">${product.price.toFixed(2)}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
              <p className="text-gray-400 leading-relaxed">{product.description}</p>
            </div>

            {/* Stock Status */}
            <div>
              <p className={`text-lg font-semibold ${product.stock > 0 ? "text-green-500" : "text-red-500"}`}>
                {product.stock > 0 ? `${product.stock} In Stock` : "Out of Stock"}
              </p>
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-white font-semibold">Quantity:</span>
                  <div className="flex items-center border-2 border-red-500 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-red-500 text-white px-3 py-2 hover:bg-red-600 transition"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="px-6 py-2 text-white bg-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="bg-red-500 text-white px-3 py-2 hover:bg-red-600 transition"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-red-500 text-white font-bold py-4 rounded-lg hover:bg-red-600 transition flex items-center justify-center gap-2 text-lg"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
