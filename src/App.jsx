import { useEffect, useState } from "react"
import ListProductsComponent from "./components/ListProductsComponent";
import { GiH2O } from "react-icons/gi";
import SingleProductComponent from "./components/SingleProductComponent";
import { ToastContainer, toast } from 'react-toastify';


function App() {
 
  //state da smestimo podatke?

  const [isLoading, setIsLoading] = useState(false);
  const [allProduct, setAllProducts] =useState([]);

  //kako i kad?

useEffect(()=>{
  //kad se pokrene ja zelim podatke
  
  fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then((data) => {
      setAllProducts(data.products);
      setIsLoading(true);
    });
    

    
},[]);



  return (
    <>

      <div>
          <h1>radi</h1>
          
          <button>Change active</button>
          <div className="flex flex-wrap justify-center items-center text-center gap-[20px]">
              {isLoading ? allProduct.map((product) => {
              return <ListProductsComponent key={product.id} product={product}/>
              }) : <h2>Loading...</h2>} 
          </div>
          
          <SingleProductComponent />
          <ToastContainer />
      </div>
    </>
  )
}

export default App
