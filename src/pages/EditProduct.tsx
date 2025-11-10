import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductForm from '../components/ProductForm'
import { useProducts } from '../context/ProductContext'

export default function EditProduct() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, updateProduct } = useProducts()
  const pid = Number(id)
  const product = products.find((p) => p.id === pid)

  if (!product) return <div>Product not found</div>

  const handleSubmit = (data: any) => {
    updateProduct({ ...data, id: pid })
    navigate('/')
  }

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initialValues={product} onSubmit={handleSubmit} />
    </div>
  )
}
