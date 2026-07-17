'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import SearchInput from './SearchInput'
import CategoryPill from './CategoryPill'
import ProductCard from './ProductCard'

const categories = ['همه', 'تجهیزات تابلو برق', 'نرمافزار ED', 'واگن', 'رله']

const products = [
  {
    id: 1,
    name: 'اسکی 7 وات',
    description: 'رادیاتور - دستهٔ روشنایی LED',
    sku: 'SKU-001',
    costPrice: 91900,
    sellPrice: 120000,
    stock: 82,
    inStock: true,
  },
  {
    id: 2,
    name: 'اسکی 8 وات',
    description: 'زائیس - دستهٔ روشنایی LED',
    sku: 'SKU-002',
    costPrice: 91900,
    sellPrice: 120000,
    stock: 0,
    inStock: false,
  },
]

export default function WarehouseManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('همه')
  const [filteredProducts, setFilteredProducts] = useState(products)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    filterProducts(query, selectedCategory)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    filterProducts(searchQuery, category)
  }

  const filterProducts = (query: string, category: string) => {
    let filtered = products

    if (query) {
      filtered = filtered.filter((p) =>
        p.name.includes(query) || p.sku.includes(query) || p.description.includes(query)
      )
    }

    if (category !== 'همه') {
      // In a real app, products would have category field
    }

    setFilteredProducts(filtered)
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">مدیریت انبار کالای الکتریکی</h1>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary text-primary hover:bg-primary/5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-primary text-primary hover:bg-primary/5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-3">جستجوی کالا</p>
        <SearchInput
          placeholder="جستجو نام، پارکد یا کد کالا (SKU)..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Action Bar */}
      <div className="bg-primary/10 border border-primary rounded-lg p-4 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="text-primary font-medium">مدیریت و افزودن دستهٔ بندی‌ها</span>
        </div>
        <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 10a1 1 0 102 0 1 1 0 00-2 0zM9 10a1 1 0 102 0 1 1 0 00-2 0zm2 0a1 1 0 102 0 1 1 0 00-2 0z" />
        </svg>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap font-medium text-sm transition-colors ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground'
                : 'border border-border text-foreground hover:border-primary'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products List */}
      <div className="space-y-4 mb-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">کالایی یافت نشد</p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 left-4 w-14 h-14 bg-primary hover:bg-opacity-90 text-primary-foreground rounded-full flex items-center justify-center shadow-lg transition-all">
        <Plus size={28} strokeWidth={2} />
      </button>
    </div>
  )
}
