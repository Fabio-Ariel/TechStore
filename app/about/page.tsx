"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="text-5xl font-bold text-foreground mb-8">Sobre a TechStore</h1>

        <div className="space-y-8 text-foreground">
          <section>
            <h2 className="text-3xl font-bold text-red-500 mb-4">Nossa História</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A TechStore foi fundada em 2023 com a missão de trazer os produtos tecnológicos mais recentes e melhores
              para clientes em todo o mundo. Acreditamos que todos merecem acesso a produtos de tecnologia de alta
              qualidade a preços competitivos.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-red-500 mb-4">Nossa Missão</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fornecer produtos tecnológicos excepcionais e atendimento ao cliente excepcional. Selecionamos nosso
              catálogo cuidadosamente para garantir que cada produto atenda aos nossos altos padrões de qualidade,
              desempenho e valor. Nossa equipe é apaixonada por tecnologia e comprometida em ajudá-lo a encontrar
              exatamente o que você precisa.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-red-500 mb-4">Por Que Nos Escolher?</h2>
            <ul className="text-lg text-muted-foreground space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span>Produtos de qualidade premium de marcas confiáveis</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span>Preços competitivos e descontos regulares</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span>Envio rápido e confiável</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span>Suporte ao cliente especializado disponível 24/7</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 font-bold">✓</span>
                <span>Devoluções fáceis e garantia de satisfação</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-red-500 mb-4">Nosso Compromisso</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Estamos comprometidos com a sustentabilidade e práticas comerciais éticas. Cada compra apoia nossa
              iniciativa de reduzir o lixo eletrônico e promover o consumo responsável de tecnologia. Junte-se a nós
              para tornar o mundo da tecnologia um lugar melhor.
            </p>
          </section>

          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-red-500 text-white font-semibold rounded hover:bg-red-600 transition"
            >
              Começar a Comprar
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
