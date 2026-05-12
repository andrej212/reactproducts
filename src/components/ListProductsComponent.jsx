import React from 'react'
import { FaShoppingBasket } from "react-icons/fa";

function ListProductsComponent({product}) {
    console.log(product);
  return (
    <div className='w-[300px] h-[full] border border-blue-500 flex flex-col items-center'>
        <img src={product.thumbnail} alt={product.title} className='w-full h-[150px] object-fill' />
        <div className='mt-[50px] text-center'>
            <h2>{product.title}</h2>
            <p>{product.price}€</p>
        </div>
        <FaShoppingBasket size={32} color='red'className='cursor-pointer'/>
    </div>
  )
}

export default ListProductsComponent