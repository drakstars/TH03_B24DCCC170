import React, { useState } from 'react'
import { Product, Category } from '../types'

const categories: Category[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác']

export default function ProductForm({ initial, onSubmit }:{ initial?: Partial<Product>, onSubmit:(p:Partial<Product>)=>void }){
  const [ten, setTen] = useState(initial?.ten || '')
  const [danhMuc, setDanhMuc] = useState<string>(initial?.danhMuc || '')
  const [gia, setGia] = useState(initial?.gia ? String(initial.gia) : '')
  const [soLuong, setSoLuong] = useState(initial?.soLuong ? String(initial.soLuong) : '')
  const [moTa, setMoTa] = useState(initial?.moTa || '')
  const [errors, setErrors] = useState<string[]>([])

  function validate(){
    const errs: string[] = []
    if(ten.trim().length < 3) errs.push('Tên sản phẩm phải có ít nhất 3 ký tự')
    const price = Number(gia)
    if(!gia || isNaN(price) || price <= 0) errs.push('Giá phải là số dương')
    const qty = Number(soLuong)
    if(!soLuong || !Number.isInteger(qty) || qty <=0) errs.push('Số lượng phải là số nguyên dương')
    if(!danhMuc) errs.push('Phải chọn danh mục')
    setErrors(errs)
    return errs.length === 0
  }

  function submit(e:React.FormEvent){
    e.preventDefault()
    if(!validate()) return
    onSubmit({ ten: ten.trim(), danhMuc: danhMuc as Category, gia: Number(gia), soLuong: Number(soLuong), moTa })
  }

  return (
    <form onSubmit={submit}>
      {errors.length>0 && <div style={{color:'red', marginBottom:8}}>{errors.map((s,i)=><div key={i}>{s}</div>)}</div>}
      <div className="form-row">
        <label>Tên</label>
        <input className="input" value={ten} onChange={e=>setTen(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Danh mục</label>
        <select className="input" value={danhMuc} onChange={e=>setDanhMuc(e.target.value)}>
          <option value="">-- Chọn --</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-row">
        <label>Giá</label>
        <input className="input" value={gia} onChange={e=>setGia(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Số lượng</label>
        <input className="input" value={soLuong} onChange={e=>setSoLuong(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Mô tả</label>
        <textarea className="input" value={moTa} onChange={e=>setMoTa(e.target.value)} />
      </div>
      <div style={{display:'flex', gap:8}}>
        <button className="button" type="submit">Lưu</button>
      </div>
    </form>
  )
}
