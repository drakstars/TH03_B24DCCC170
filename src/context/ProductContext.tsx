import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Product } from '../types/Product'
import { initialProducts } from '../data/initialProducts'

type State = {
  products: Product[]
}

type Action =
  | { type: 'ADD'; payload: Product }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: number }

const initialState: State = { products: initialProducts }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return { products: [action.payload, ...state.products] }
    case 'UPDATE':
      return {
        products: state.products.map((p) => (p.id === action.payload.id ? action.payload : p))
      }
    case 'DELETE':
      return { products: state.products.filter((p) => p.id !== action.payload) }
    default:
      return state
  }
}

type ProductContextType = {
  products: Product[]
  addProduct: (p: Omit<Product, 'id'>) => void
  updateProduct: (p: Product) => void
  deleteProduct: (id: number) => void
}

const ProductContext = createContext<ProductContextType | undefined>(undefined)

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addProduct = (p: Omit<Product, 'id'>) => {
    const id = state.products.length ? Math.max(...state.products.map((x) => x.id)) + 1 : 1
    dispatch({ type: 'ADD', payload: { ...p, id } })
  }

  const updateProduct = (p: Product) => dispatch({ type: 'UPDATE', payload: p })

  const deleteProduct = (id: number) => dispatch({ type: 'DELETE', payload: id })

  return (
    <ProductContext.Provider value={{ products: state.products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProducts = () => {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
