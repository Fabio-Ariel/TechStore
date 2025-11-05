"use client"

interface Category {
  id: number
  name: string
  slug: string
}

interface FilterSidebarProps {
  categories: Category[]
  selectedCategory: number | null
  onCategoryChange: (categoryId: number | null) => void
  sortBy: string
  onSortChange: (sortBy: string) => void
}

export default function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}: FilterSidebarProps) {
  return (
    <aside className="w-64 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground mb-3">Ordenar Por</h3>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full bg-card border-2 border-red-500 rounded-lg py-2 px-3 text-foreground focus:outline-none focus:border-red-400 transition"
        >
          <option value="newest">Mais Recentes</option>
          <option value="price_low">Preço: Menor para Maior</option>
          <option value="price_high">Preço: Maior para Menor</option>
          <option value="name">Nome: A a Z</option>
        </select>
      </div>

      <div>
        <h3 className="text-lg font-bold text-foreground mb-3">Categorias</h3>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={`block w-full text-left px-3 py-2 rounded-lg transition ${
              selectedCategory === null
                ? "bg-red-500 text-white font-semibold"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Todos os Produtos
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg transition ${
                selectedCategory === category.id
                  ? "bg-red-500 text-white font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
