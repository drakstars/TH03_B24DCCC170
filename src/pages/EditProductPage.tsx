import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'
import ProductForm from '../components/ProductForm'

export default function EditProductPage(){
  const { id } = useParams()
  const { state, dispatch } = useProducts()
  const navigate = useNavigate()
  const pid = Number(id)
  const product = state.products.find(p=>p.id===pid)
  if(!product) return <div>Không tìm thấy sản phẩm</div>

  function handleSubmit(payload:any){
    const updated = { ...product, ...payload }
    dispatch({ type: 'update', payload: updated })
    navigate(`/products/${pid}`)
  }

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initial={product} onSubmit={handleSubmit} />
    </div>
  )
}
