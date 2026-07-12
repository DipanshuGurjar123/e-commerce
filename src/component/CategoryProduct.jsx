import React from 'react'
import { useParams } from 'react-router'
import products from '../data/productData';

const CategoryProduct = () => {
    const { category } = useParams();

    const categoryProduct = products.filter((item) =>
    item.category === category);

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 p-5'>
        
      {
        categoryProduct.map((item) => (
            
            <div
            key={item.id}
            className='border rounded-lg shadow-md p-3'
            >
                
                <img src={item.image} alt=""
                className='w-full h-48 rounded'
                />
                <h2>{item.shortDescription}</h2>
                <p>{item.price}</p>
            </div>
        ))
      }
    </div>
  )
}

export default CategoryProduct

