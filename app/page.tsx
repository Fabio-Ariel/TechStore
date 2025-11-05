"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/contexts/auth-context"
import { Navigation } from "@/components/navigation"
import ProductCard from "@/components/product-card"
import { ShoppingBag, Truck, Shield, Headphones } from "lucide-react"

interface Product {
  id: number
  name: string
  description: string
  price: number
  discounted_price: number
  image_url: string
  stock: number
  discount_percentage: number
  is_featured: boolean
}

interface Category {
  id: number
  name: string
  slug: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export default function Home() {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingCategories, setLoadingCategories] = useState(true)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router])

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/v1/products/?is_featured=true&ordering=-created_at`)
        if (response.ok) {
          const data = await response.json()
          const products = data.results || data
          setFeaturedProducts(products.slice(0, 6))
        }
      } catch (error) {
        console.error("Erro ao buscar produtos em destaque:", error)
      } finally {
        setLoadingProducts(false)
      }
    }

    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/v1/categories/`)
        if (response.ok) {
          const data = await response.json()
          setCategories(data.results || data)
        }
      } catch (error) {
        console.error("Erro ao buscar categorias:", error)
      } finally {
        setLoadingCategories(false)
      }
    }

    if (isAuthenticated) {
      fetchFeaturedProducts()
      fetchCategories()
    }
  }, [isAuthenticated])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="relative min-h-[80vh] flex flex-col items-center justify-center bg-gradient-to-br from-red-500/10 via-background to-background px-4 py-20">
        <div className="text-center space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground text-balance">Bem-vindo à TechStore</h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance">
            Sua loja online de produtos tecnológicos premium com os melhores preços e qualidade garantida
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/shop"
              className="inline-block px-8 py-4 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition shadow-lg"
            >
              Explorar Produtos
            </Link>
            <Link
              href="/about"
              className="inline-block px-8 py-4 bg-card border-2 border-border text-foreground font-semibold rounded-lg hover:bg-muted transition"
            >
              Sobre Nós
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Compra Segura</h3>
              <p className="text-sm text-muted-foreground">Pagamento 100% seguro e protegido</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Entrega Rápida</h3>
              <p className="text-sm text-muted-foreground">Receba seus produtos em até 7 dias</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Garantia Total</h3>
              <p className="text-sm text-muted-foreground">Produtos com garantia de fábrica</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Suporte 24/7</h3>
              <p className="text-sm text-muted-foreground">Atendimento sempre disponível</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Explore por Categoria</h2>
          <p className="text-center text-muted-foreground mb-12">Encontre exatamente o que você procura</p>

          {loadingCategories ? (
            <div className="text-center text-muted-foreground">
              <p>Carregando categorias...</p>
            </div>
          ) : categories.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.id}`}
                  className="group p-6 bg-card border-2 border-border rounded-lg hover:border-red-500 transition text-center"
                >
                  <h3 className="text-lg font-bold text-foreground group-hover:text-red-500 transition">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>Nenhuma categoria disponível</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-center">Produtos em Destaque</h2>
          <p className="text-center text-muted-foreground mb-12">Produtos especialmente selecionados para você</p>

          {loadingProducts ? (
            <div className="text-center text-muted-foreground">
              <p>Carregando produtos...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="text-center">
                <Link
                  href="/shop"
                  className="inline-block px-8 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
                >
                  Ver Todos os Produtos
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>Nenhum produto em destaque no momento</p>
              <Link href="/shop" className="text-red-500 hover:underline font-semibold mt-4 inline-block">
                Ir para a loja →
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
