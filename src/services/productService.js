import axios from "axios";

class ProductService {
    static getAllProducts = () => axios.get('https://Dummyjson.com/products');
    static getSingleProduct = () => axios.get('products/1');
}

export default ProductService;




