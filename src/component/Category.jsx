import React from 'react'
import products from '../data/productData'
import { Link } from 'react-router'

const Category = () => {

    const categories = [
        products.find((item) => 
        item.category === "Electronics"),
        products.find((item) =>
        item.category === "Fashion"),
        products.find((item) =>
        item.category === "Home & Kitchen"),
        products.find((item) =>
        item.category === "Sports"),
        products.find((item) =>
        item.category === "Books")
    ]

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 p-5'>
      {categories.map((item) => (
        <Link key={item.id} to={`/category/${item.category}`}>
            <div className='border rounded-lg p-3 shadow-md hover:shadow-lg'>
                <img src={item.image} alt='image'
                className='w-full h-48 rounded'
                />
                <h2>{item.category}</h2>
            </div>
        </Link>
      ))}
    </div>
  )
}

export default Category
