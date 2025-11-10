import React from 'react'
import { Product } from '../types'
import ProductCard from './ProductCard'

export default function ProductList({ products }:{ products:Product[] }){
  return (
    <div className="product-grid">
      {products.map(p=> <ProductCard key={p.id} p={p} />)}
    </div>
  )
}
