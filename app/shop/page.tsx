"use client"

import { useState, useEffect } from "react"
import ProductCard from "@/components/product-card"
import SearchBar from "@/components/search-bar"
import FilterSidebar from "@/components/filter-sidebar"
import { Navigation } from "@/components/navigation"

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

interface Category {
  id: number
  name: string
  slug: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState("newest")

  useEffect(() => {
    fetchCategories()
    fetchProducts()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [searchTerm, selectedCategory, sortBy])

  const fetchCategories = async () => {
    try {
      const url = `${API_BASE_URL}/v1/categories/`

      const response = await fetch(url)

      if (response.ok) {
        const data = await response.json()
        setCategories(data.results || data)
      } else {
        console.error("Failed to fetch categories:", response.statusText)
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    }
  }

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const url = `${API_BASE_URL}/v1/products/?`
      const params = new URLSearchParams()

      if (searchTerm) params.append("search", searchTerm)
      if (selectedCategory) params.append("category", selectedCategory.toString())

      const orderingMap: Record<string, string> = {
        newest: "-created_at",
        price_low: "price",
        price_high: "-price",
        name: "name",
      }
      params.append("ordering", orderingMap[sortBy])

      const fullUrl = url + params.toString()

      const response = await fetch(fullUrl)

      if (response.ok) {
        const data = await response.json()
        setProducts(data.results || data)
      } else {
        console.error("Failed to fetch products:", response.statusText)
      }
    } catch (error) {
      console.error("Failed to fetch products:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="mx-auto max-w-7xl px-4 py-8">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <div className="flex gap-8 mt-8">
          {/* Sidebar */}
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Carregando produtos...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Nenhum produto encontrado</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
