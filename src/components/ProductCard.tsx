import React from 'react'
import { Product } from '../types/Product'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
      <h3 style={{ margin: '0 0 8px' }}>{product.ten}</h3>
      <div>Giá: {product.gia.toLocaleString()} VND</div>
      <div>Danh mục: {product.danhMuc}</div>
      <div>Số lượng: {product.soLuong}</div>
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <Link to={`/products/${product.id}`}>
          <button>View</button>
        </Link>
        <Link to={`/edit/${product.id}`}>
          <button>Edit</button>
        </Link>
      </div>
    </div>
  )
}
