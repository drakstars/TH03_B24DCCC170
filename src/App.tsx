import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetailsPage from './pages/ProductDetailsPage'
import AddProductPage from './pages/AddProductPage'
import EditProductPage from './pages/EditProductPage'

export default function App(){
  return (
    <div className="container">
      <header className="header">
        <h1><Link to="/">Product Manager</Link></h1>
        <nav>
          <Link to="/add" className="button">Thêm sản phẩm</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products/:id" element={<ProductDetailsPage/>} />
        <Route path="/add" element={<AddProductPage/>} />
        <Route path="/edit/:id" element={<EditProductPage/>} />
      </Routes>
    </div>
  )
}
