"use client"
import Link from "next/link"
import type React from "react"

import { ShoppingCart } from "lucide-react"
import { useCart } from "./cart-context"

interface Product {
  id: number
  name: string
  description: string
  price: number
  discounted_price: number
  image_url: string
  stock: number
  discount_percentage: number
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  const discountPercentage = Number(product.discount_percentage)
  const price = Number(product.price)
  const discountedPrice = Number(product.discounted_price)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    addToCart({
      id: product.id,
      name: product.name,
      price: price,
      discounted_price: discountedPrice,
      image_url: product.image_url,
      stock: product.stock,
      quantity: 1,
      discount_percentage: discountPercentage,
    })
  }

  const discountBadge = discountPercentage > 0 && (
    <div className="absolute top-3 right-3 bg-yellow-400 text-black px-3 py-1 text-sm font-bold rounded">
      -{discountPercentage.toFixed(0)}%
    </div>
  )

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group cursor-pointer h-full">
        <div className="relative border-2 border-red-500 rounded-lg overflow-hidden bg-card p-4 transition-all hover:shadow-lg hover:shadow-red-500/50">
          {discountBadge}

          {/* Product Image */}
          <div className="relative w-full h-48 mb-4 flex items-center justify-center bg-muted rounded">
            <img
              src={product.image_url || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-foreground group-hover:text-red-500 transition">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>

            {/* Price */}
            <div className="flex items-center gap-2 pt-2">
              {discountPercentage > 0 ? (
                <>
                  <span className="text-sm text-muted-foreground line-through">R$ {price.toFixed(2)}</span>
                  <span className="text-xl font-bold text-red-500">R$ {discountedPrice.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-xl font-bold text-foreground">R$ {price.toFixed(2)}</span>
              )}
            </div>

            <p className={`text-xs font-semibold ${product.stock > 0 ? "text-green-500" : "text-red-500"}`}>
              {product.stock > 0 ? "Em Estoque" : "Fora de Estoque"}
            </p>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full mt-3 bg-red-500 hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded flex items-center justify-center gap-2 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {product.stock > 0 ? "Adicionar ao Carrinho" : "Fora de Estoque"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
