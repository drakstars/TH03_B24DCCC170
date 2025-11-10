import React from 'react'
import { Product } from '../types'
import { Link, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductContext'

export default function ProductCard({ p }: { p: Product }){
  const { dispatch } = useProducts()
  const navigate = useNavigate()
  return (
    <div className="card">
      <h3>{p.ten}</h3>
      <p className="small">{p.danhMuc} • {p.soLuong} sản phẩm</p>
      <p style={{fontWeight:600}}>{p.gia.toLocaleString('vi-VN')} ₫</p>
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <button className="button" onClick={()=>navigate(`/products/${p.id}`)}>Xem</button>
        <Link to={`/edit/${p.id}`} className="button secondary">Sửa</Link>
        <button className="button secondary" onClick={()=>{
          if(confirm('Bạn có chắc muốn xóa?')) dispatch({type:'delete', payload: p.id})
        }}>Xóa</button>
      </div>
    </div>
  )
}
