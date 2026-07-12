import React from 'react'
import Home from './component/Home'
import { Route, Routes } from 'react-router'
import CategoryProduct from './component/CategoryProduct'
import Category from './component/Category'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='category' element={<Category />}/>
        <Route path='/category/:category' element={<CategoryProduct />}/>
      </Routes>
    </div>
  )
}

export default App
