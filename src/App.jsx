import { useEffect, useState } from "react"
import { GiH2O } from "react-icons/gi";
import { ToastContainer, toast } from 'react-toastify';
import ProductService from "./services/productService";
import axios from "axios";

axios.defaults.baseURL = 'https://dummyjson.com';



function App() {
//smjesti sve todos
useEffect(()=>{
  ProductService.getSingleProduct()
  .then(res => console.log(res))
  .catch(err => console.log(err))
},[]);
 
  return (
    <div className="container mx-auto flex flex-col items-center justify-center">
      <h1 className="text-[60px] text-green-600 font-extrabold my-[30px]">todo app</h1>
    </div>
  )
}

export default App
