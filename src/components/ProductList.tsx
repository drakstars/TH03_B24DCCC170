import React from 'react'
import { Product } from '../types/Product'
import ProductCard from './ProductCard'

export default function ProductList({ products }: { products: Product[] }) {
  if (!products.length) return <div>Không tìm thấy sản phẩm</div>
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12 }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
