import React from 'react'
import { Category } from '../types/Product'

export default function Filter({
  category,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinChange,
  onMaxChange
}: {
  category: string
  onCategoryChange: (v: string) => void
  minPrice: number | ''
  maxPrice: number | ''
  onMinChange: (v: number | '') => void
  onMaxChange: (v: number | '') => void
}) {
  const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
        <option value="">-- All --</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input placeholder="Min giá" type="number" value={minPrice as any} onChange={(e) => onMinChange(e.target.value === '' ? '' : Number(e.target.value))} />
      <input placeholder="Max giá" type="number" value={maxPrice as any} onChange={(e) => onMaxChange(e.target.value === '' ? '' : Number(e.target.value))} />
    </div>
  )
}
