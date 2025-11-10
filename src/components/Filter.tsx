import React from 'react'
import { Category } from '../types'

const categories: (Category|'')[] = ['', 'Điện tử','Quần áo','Đồ ăn','Sách','Khác']

export default function Filter({ cat, setCat, min, setMin, max, setMax }:{ cat:string, setCat:(s:string)=>void, min:string, setMin:(s:string)=>void, max:string, setMax:(s:string)=>void }){
  return (
    <div style={{display:'flex', gap:8}}>
      <select className="input" value={cat} onChange={e=>setCat(e.target.value)}>
        <option value="">Tất cả danh mục</option>
        {categories.filter(Boolean).map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
      <input className="input" placeholder="Giá min" value={min} onChange={e=>setMin(e.target.value)} />
      <input className="input" placeholder="Giá max" value={max} onChange={e=>setMax(e.target.value)} />
    </div>
  )
}
