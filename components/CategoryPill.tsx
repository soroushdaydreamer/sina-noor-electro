'use client'

import { X } from 'lucide-react'

interface CategoryPillProps {
  label: string
  isActive?: boolean
  isAddButton?: boolean
  onToggle?: () => void
}

export default function CategoryPill({
  label,
  isActive = false,
  isAddButton = false,
  onToggle,
}: CategoryPillProps) {
  const baseClasses =
    'inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors text-sm whitespace-nowrap'

  if (isAddButton) {
    return (
      <button
        onClick={onToggle}
        className={`${baseClasses} border border-primary text-primary bg-white hover:bg-background`}
      >
        <span>+</span>
        {label}
      </button>
    )
  }

  if (isActive) {
    return (
      <button
        onClick={onToggle}
        className={`${baseClasses} bg-primary text-primary-foreground hover:bg-opacity-90`}
      >
        {label}
      </button>
    )
  }

  return (
    <button
      onClick={onToggle}
      className={`${baseClasses} border border-muted bg-white text-foreground hover:border-primary hover:text-primary`}
    >
      {label}
    </button>
  )
}
