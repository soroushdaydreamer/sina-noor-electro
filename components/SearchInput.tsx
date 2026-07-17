'use client'

import { Search } from 'lucide-react'
import { InputHTMLAttributes } from 'react'

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string
}

export default function SearchInput({
  placeholder = 'جستجو...',
  ...props
}: SearchInputProps) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        className="w-full px-4 py-3 pr-10 rounded-full border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        {...props}
      />
      <Search
        size={20}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        strokeWidth={1.5}
      />
    </div>
  )
}
