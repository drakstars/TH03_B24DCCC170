import React from 'react'
import { useNavigate } from 'react-router-dom'
import ProductForm from '../components/ProductForm'
import { useProducts } from '../context/ProductContext'
import { Product } from '../types/Product'

export default function AddProduct() {
  const { addProduct } = useProducts()
  const navigate = useNavigate()

  const handleSubmit = (data: Omit<Product, 'id'>) => {
    addProduct(data)
    navigate('/')
  }

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  )
}
