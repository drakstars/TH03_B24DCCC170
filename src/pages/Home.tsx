import React, { useMemo, useState } from 'react'
import { useProducts } from '../context/ProductContext'
import ProductList from '../components/ProductList'
import SearchBar from '../components/SearchBar'
import Filter from '../components/Filter'
import Pagination from '../components/Pagination'
import { Product } from '../types/Product'

const PER_PAGE = 6

export default function Home() {
  const { products } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('')
  const [minPrice, setMinPrice] = useState<number | ''>('')
  const [maxPrice, setMaxPrice] = useState<number | ''>('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let items = products as Product[]
    if (search.trim()) {
      const s = search.toLowerCase()
      items = items.filter((p) => p.ten.toLowerCase().includes(s))
    }
    if (category) items = items.filter((p) => p.danhMuc === category)
    if (minPrice !== '') items = items.filter((p) => p.gia >= Number(minPrice))
    if (maxPrice !== '') items = items.filter((p) => p.gia <= Number(maxPrice))
    return items
  }, [products, search, category, minPrice, maxPrice])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, pageCount)
  const paged = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const handlePage = (p: number) => setPage(p)

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <SearchBar value={search} onChange={setSearch} />
        <Filter
          category={category}
          onCategoryChange={setCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinChange={setMinPrice}
          onMaxChange={setMaxPrice}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        Tổng: {filtered.length} sản phẩm — Trang {currentPage} / {pageCount}
      </div>

      <ProductList products={paged} />

      <Pagination current={currentPage} total={pageCount} onChange={handlePage} />
    </div>
  )
}
