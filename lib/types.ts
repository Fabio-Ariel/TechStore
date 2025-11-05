/**
 * Tipos centralizados para todo o projeto
 * Este arquivo centraliza todos os tipos TypeScript utilizados na aplicação
 */

// Autenticação
export type LoginCredentials = {
  username: string
  password: string
}

export type AuthResponse = {
  access: string
  refresh: string
}

export type User = {
  id: number
  username: string
  email: string
}

// Produtos
export type Product = {
  id: number
  name: string
  description: string
  price: number
  discount_price?: number
  category: Category
  image_url?: string
  stock: number
  in_stock: boolean
  created_at: string
  updated_at: string
}

export type Category = {
  id: number
  name: string
  description: string
}

// Carrinho e Pedidos
export type CartItem = {
  id: number
  product: Product
  quantity: number
  total_price: number
}

export type Cart = {
  id: number
  items: CartItem[]
  total_price: number
  created_at: string
}

export type Order = {
  id: number
  user: User
  items: CartItem[]
  total_price: number
  status: "pending" | "processing" | "completed" | "cancelled"
  created_at: string
  updated_at: string
}

export type ShippingInfo = {
  full_name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  postal_code: string
}

// Contexto de Autenticação
export type AuthContextType = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
  register: (email: string, username: string, password: string) => Promise<void>
}

// Resposta paginada da API
export type PaginatedResponse<T> = {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

// Erro da API
export type ApiError = {
  message: string
  status: number
}
