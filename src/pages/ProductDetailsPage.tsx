import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'

export default function ProductDetailsPage(){
  const { id } = useParams()
  const { state } = useProducts()
  const pid = Number(id)
  const product = state.products.find(p=>p.id === pid)
  if(!product) return <div>Không tìm thấy sản phẩm. <Link to="/">Về trang chủ</Link></div>
  return (
    <div>
      <h2>{product.ten}</h2>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString('vi-VN')} ₫</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      <div style={{marginTop:12}}>
        <Link to={`/edit/${product.id}`} className="button secondary">Sửa</Link>
        <Link to="/" className="button" style={{marginLeft:8}}>Về</Link>
      </div>
    </div>
  )
}
