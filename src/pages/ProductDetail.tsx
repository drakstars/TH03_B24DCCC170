import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, deleteProduct } = useProducts()
  const pid = Number(id)
  const product = products.find((p) => p.id === pid)

  if (!product) return <div>Product not found</div>

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      deleteProduct(pid)
      navigate('/')
    }
  }

  return (
    <div>
      <h2>{product.ten}</h2>
      <div>Danh mục: {product.danhMuc}</div>
      <div>Giá: {product.gia.toLocaleString()} VND</div>
      <div>Số lượng: {product.soLuong}</div>
      <p>{product.moTa}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link to={`/edit/${product.id}`}>
          <button>Edit</button>
        </Link>
        <button onClick={handleDelete}>Delete</button>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  )
}
