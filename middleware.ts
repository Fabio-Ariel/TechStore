/**
 * Middleware Next.js para proteção de rotas
 * Verifica autenticação antes de permitir acesso às rotas protegidas
 */

import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("access_token")?.value
  const pathname = request.nextUrl.pathname

  // Rotas públicas que não requerem autenticação
  const publicRoutes = ["/login", "/register"]

  // Se está acessando rota pública
  if (publicRoutes.includes(pathname)) {
    // Se está autenticado, redireciona para home
    if (token) {
      return NextResponse.redirect(new URL("/", request.url))
    }
    return NextResponse.next()
  }

  // Para rotas protegidas, verifica token
  if (!token && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}
