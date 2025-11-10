import React, { useState } from 'react'
import { Product, Category } from '../types/Product'

type Props = {
  initialValues?: Product
  onSubmit: (data: Omit<Product, 'id'>) => void
}

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

export default function ProductForm({ initialValues, onSubmit }: Props) {
  const [ten, setTen] = useState(initialValues?.ten ?? '')
  const [danhMuc, setDanhMuc] = useState<Category | ''>(initialValues?.danhMuc ?? '')
  const [gia, setGia] = useState<number | ''>(initialValues?.gia ?? '')
  const [soLuong, setSoLuong] = useState<number | ''>(initialValues?.soLuong ?? '')
  const [moTa, setMoTa] = useState(initialValues?.moTa ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!ten || ten.trim().length < 3) e.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự'
    if (danhMuc === '') e.danhMuc = 'Danh mục bắt buộc'
    if (gia === '' || Number(gia) <= 0 || isNaN(Number(gia))) e.gia = 'Giá phải là số dương'
    if (soLuong === '' || !Number.isInteger(Number(soLuong)) || Number(soLuong) < 0) e.soLuong = 'Số lượng phải là số nguyên dương'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    onSubmit({ ten: ten.trim(), danhMuc: danhMuc as Category, gia: Number(gia), soLuong: Number(soLuong), moTa: moTa.trim() })
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 500 }}>
      <label>
        Tên
        <input value={ten} onChange={(e) => setTen(e.target.value)} />
        {errors.ten && <div style={{ color: 'red' }}>{errors.ten}</div>}
      </label>

      <label>
        Danh mục
        <select value={danhMuc} onChange={(e) => setDanhMuc(e.target.value as Category)}>
          <option value="">-- Chọn --</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.danhMuc && <div style={{ color: 'red' }}>{errors.danhMuc}</div>}
      </label>

      <label>
        Giá
        <input type="number" value={gia as any} onChange={(e) => setGia(e.target.value === '' ? '' : Number(e.target.value))} />
        {errors.gia && <div style={{ color: 'red' }}>{errors.gia}</div>}
      </label>

      <label>
        Số lượng
        <input type="number" value={soLuong as any} onChange={(e) => setSoLuong(e.target.value === '' ? '' : Number(e.target.value))} />
        {errors.soLuong && <div style={{ color: 'red' }}>{errors.soLuong}</div>}
      </label>

      <label>
        Mô tả
        <textarea value={moTa} onChange={(e) => setMoTa(e.target.value)} />
      </label>

      <div>
        <button type="submit">Lưu</button>
      </div>
    </form>
  )
}
