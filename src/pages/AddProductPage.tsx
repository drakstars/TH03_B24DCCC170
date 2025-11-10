import React from 'react'
import { useProducts } from '../context/ProductContext'
import ProductForm from '../components/ProductForm'
import { useNavigate } from 'react-router-dom'

export default function AddProductPage(){
  const { state, dispatch } = useProducts()
  const navigate = useNavigate()

  function handleSubmit(payload:any){
    const nextId = state.products.reduce((max,p)=> Math.max(max,p.id), 0) + 1
    const newProduct = { id: nextId, ...payload }
    dispatch({ type: 'add', payload: newProduct })
    navigate('/')
  }

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  )
}
