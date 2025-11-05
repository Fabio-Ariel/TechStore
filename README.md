# TechStore E-Commerce Platform

Plataforma de e-commerce moderna desenvolvida com **Next.js**, **React**, **TypeScript** e **Django REST API**, com autenticação JWT, design responsivo e gestão completa de produtos.

## 📋 Índice

- [Características](#características)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Como Usar](#como-usar)
- [Funcionalidades](#funcionalidades)
- [Endpoints da API](#endpoints-da-api)

## ✨ Características

### Frontend (Next.js + React)
- ✅ **Autenticação JWT** - Login seguro com tokens JWT e refresh token
- ✅ **Rotas Protegidas** - Middleware para proteção de rotas autenticadas
- ✅ **Context API** - Gerenciamento global de estado com useContext
- ✅ **Tipos Centralizados** - Arquivo `types.ts` com todos os tipos TypeScript
- ✅ **Design Responsivo** - Interface moderna com Tailwind CSS
- ✅ **Filtros e Busca** - Filtrar produtos por categoria e buscar por nome
- ✅ **Carrinho de Compras** - Sistema de carrinho com persistência local
- ✅ **Checkout** - Fluxo completo de compra com confirmação

### Backend (Django REST Framework)
- ✅ **Autenticação JWT** - Implementação segura com tokens
- ✅ **CRUD Completo** - Listar, criar, editar e deletar produtos
- ✅ **Categorias** - Organização de produtos por categorias
- ✅ **Gestão de Stock** - Controle de estoque de produtos
- ✅ **Admin Django** - Interface admin para gerenciar produtos

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Next.js 16** - Framework React com SSR/SSG
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Estilização responsiva
- **Axios** - Cliente HTTP para consumir API
- **React Router** - Roteamento

### Backend
- **Django 4.2+** - Framework web Python
- **Django REST Framework** - API REST
- **JWT (Simple JWT)** - Autenticação segura
- **SQLite/PostgreSQL** - Banco de dados

## 📁 Estrutura do Projeto

\`\`\`
.
├── app/                          # Rotas Next.js
│   ├── layout.tsx               # Layout raiz com AuthProvider
│   ├── page.tsx                 # Página inicial (protegida)
│   ├── login/
│   │   └── page.tsx             # Página de login
│   ├── shop/
│   │   └── page.tsx             # Página da loja com filtros
│   ├── products/
│   │   └── [id]/
│   │       └── page.tsx         # Detalhes do produto
│   ├── cart/
│   │   └── page.tsx             # Página do carrinho
│   └── checkout/
│       └── page.tsx             # Página de checkout
│
├── lib/                          # Utilitários e configurações
│   ├── types.ts                 # Tipos centralizados do projeto
│   ├── api-client.ts            # Cliente Axios com interceptadores
│   ├── contexts/
│   │   └── auth-context.tsx     # Contexto de autenticação
│   └── utils.ts                 # Funções utilitárias
│
├── components/                   # Componentes React reutilizáveis
│   ├── cart-button.tsx          # Botão do carrinho
│   ├── cart-context.tsx         # Contexto do carrinho
│   ├── product-card.tsx         # Card de produto
│   ├── filter-sidebar.tsx       # Sidebar de filtros
│   ├── search-bar.tsx           # Barra de busca
│   └── ui/                      # Componentes shadcn/ui
│
├── middleware.ts                 # Middleware Next.js para rotas protegidas
├── app/globals.css              # Estilos globais com design tokens
├── next.config.mjs              # Configuração Next.js
├── tsconfig.json                # Configuração TypeScript
│
└── backend/                      # Django REST API
    ├── myapp/
    │   ├── models.py            # Modelos Product, Category
    │   ├── admin.py             # Admin Django customizado
    │   ├── api/v1/
    │   │   ├── serializers.py   # Serializadores DRF
    │   │   ├── viewsets.py      # ViewSets para CRUD
    │   │   └── router.py        # Roteador DRF
    │   └── migrations/          # Migrações do banco
    │
    ├── myproject/
    │   ├── settings.py          # Configurações Django (JWT, CORS)
    │   ├── urls.py              # URLs raiz
    │   ├── authentication.py    # Autenticação customizada
    │   └── wsgi.py              # WSGI para produção
    │
    └── manage.py                # CLI Django
\`\`\`

## 📦 Pré-requisitos

- **Node.js** 18+ e npm/pnpm
- **Python** 3.9+
- **pip** (gerenciador de pacotes Python)

## 🚀 Instalação

### Frontend (Next.js)

\`\`\`bash
# Clone o repositório
git clone <url-do-repositorio>
cd techstore

# Instale as dependências
npm install
# ou
pnpm install

# Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com a URL da API

# Execute o servidor de desenvolvimento
npm run dev
# Acesse http://localhost:3000
\`\`\`

### Backend (Django)

\`\`\`bash
# Entre no diretório backend
cd backend

# Crie um ambiente virtual
python -m venv venv

# Ative o ambiente virtual
# No Windows:
venv\Scripts\activate
# No macOS/Linux:
source venv/bin/activate

# Instale as dependências
pip install -r requirements.txt

# Execute as migrações
python manage.py migrate

# Crie um superusuário
python manage.py createsuperuser

# Execute o servidor
python manage.py runserver
# Acesse http://localhost:8000/admin
\`\`\`

## 🔐 Variáveis de Ambiente

### Frontend (.env.local)

\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
\`\`\`

### Backend (.env no diretório backend)

\`\`\`env
DEBUG=True
SECRET_KEY=sua-chave-secreta-aqui
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=sqlite:///db.sqlite3
CORS_ALLOWED_ORIGINS=http://localhost:3000
\`\`\`

## 📖 Como Usar

### 1. **Registre-se ou Faça Login**
- Acesse `/login`
- Digite suas credenciais
- Serão criados tokens JWT automaticamente

### 2. **Navegue pela Loja**
- Acesse `/shop` para ver todos os produtos
- Use os filtros de categoria e ordenação
- Use a barra de busca para encontrar produtos

### 3. **Visualize Detalhes do Produto**
- Clique em qualquer produto
- Veja descrição completa, preço e disponibilidade
- Adicione ao carrinho

### 4. **Gerencie seu Carrinho**
- Clique no ícone do carrinho
- Ajuste quantidades ou remova itens
- Prossiga para checkout

### 5. **Complete a Compra**
- Preencha informações de envio
- Revise o pedido
- Clique "Completar Pedido"

### 6. **Administre Produtos** (Admin Django)
- Acesse `http://localhost:8000/admin`
- Faça login com o superusuário
- Adicione, edite ou delete produtos
- Gerenciar categorias e estoque

## ✅ Funcionalidades

### Autenticação & Autorização
- ✅ Registro de novo usuário
- ✅ Login com JWT
- ✅ Refresh token automático
- ✅ Logout e limpeza de sessão
- ✅ Rotas protegidas com middleware

### Produtos & Catálogo
- ✅ Listar todos os produtos
- ✅ Filtrar por categoria
- ✅ Ordenar por preço/nome
- ✅ Buscar produtos em tempo real
- ✅ Detalhes completos do produto
- ✅ Imagens e descrições

### Carrinho & Checkout
- ✅ Adicionar produtos ao carrinho
- ✅ Ajustar quantidades
- ✅ Remover itens
- ✅ Calcular total automaticamente
- ✅ Persistência local do carrinho
- ✅ Formulário de checkout com validação
- ✅ Confirmação de pedido

### Admin & Gestão
- ✅ Interface admin Django customizada
- ✅ CRUD completo de produtos
- ✅ Gestão de categorias
- ✅ Controle de estoque
- ✅ Listagem de pedidos

## 🔗 Endpoints da API

### Autenticação
- `POST /api/token/` - Login (retorna access + refresh token)
- `POST /api/token/refresh/` - Renovar token de acesso

### Produtos
- `GET /api/v1/products/` - Listar produtos (com filtros)
- `GET /api/v1/products/{id}/` - Detalhes do produto
- `POST /api/v1/products/` - Criar produto (admin)
- `PUT /api/v1/products/{id}/` - Editar produto (admin)
- `DELETE /api/v1/products/{id}/` - Deletar produto (admin)

### Categorias
- `GET /api/v1/categories/` - Listar categorias
- `GET /api/v1/categories/{id}/` - Detalhes da categoria

### Pedidos
- `GET /api/v1/orders/` - Listar pedidos do usuário
- `POST /api/v1/orders/` - Criar novo pedido
- `GET /api/v1/orders/{id}/` - Detalhes do pedido

## 📸 Screenshots

### Página de Login
![Login](https://via.placeholder.com/600x400?text=Página+de+Login)

### Loja com Filtros
![Shop](https://via.placeholder.com/600x400?text=Loja+com+Produtos)

### Detalhes do Produto
![Product Detail](https://via.placeholder.com/600x400?text=Detalhes+do+Produto)

### Carrinho de Compras
![Cart](https://via.placeholder.com/600x400?text=Carrinho)

### Checkout
![Checkout](https://via.placeholder.com/600x400?text=Checkout)

## 💡 Boas Práticas Implementadas

- ✅ **Separação de Responsabilidades** - Componentes, contextos, serviços bem definidos
- ✅ **Tipos TypeScript** - Tipos centralizados em `types.ts`
- ✅ **Componentes Reutilizáveis** - Código DRY e modular
- ✅ **Tratamento de Erros** - Tratamento robusto em API e UI
- ✅ **Código Comentado** - Comentários JSDoc em funções importantes
- ✅ **Responsive Design** - Mobile-first com Tailwind CSS
- ✅ **Performance** - Lazy loading de componentes com Suspense
- ✅ **Segurança** - JWT, CORS, proteção de rotas

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou pull requests com melhorias!

## 📄 Licença

Este projeto está sob licença MIT.

---

**Desenvolvido com ❤️ para a Avaliação de Web II - Segunda Unidade**
