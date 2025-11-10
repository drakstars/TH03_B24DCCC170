import React, { useMemo, useState } from 'react'
import { useProducts } from '../context/ProductContext'
import SearchBar from '../components/SearchBar'
import Filter from '../components/Filter'
import ProductList from '../components/ProductList'
import Pagination from '../components/Pagination'

const PAGE_SIZE = 6

export default function Home(){
  const { state } = useProducts()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(()=>{
    let list = state.products.slice().reverse() // newest first
    if(query) list = list.filter(p=> p.ten.toLowerCase().includes(query.toLowerCase()))
    if(cat) list = list.filter(p=> p.danhMuc === cat)
    const minN = Number(min)||0
    const maxN = Number(max)||Infinity
    list = list.filter(p=> p.gia >= minN && p.gia <= maxN)
    return list
  }, [state.products, query, cat, min, max])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const shown = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)

  return (
    <div>
      <div className="search-filter">
        <SearchBar value={query} onChange={setQuery} />
        <Filter cat={cat} setCat={setCat} min={min} setMin={setMin} max={max} setMax={setMax} />
      </div>

      <div className="small">Tổng: {filtered.length} sản phẩm • Trang {page}/{totalPages}</div>

      <ProductList products={shown} />

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </div>
  )
}
