import React from 'react'
import {Link} from"react-router-dom"

 function ProductCard({product}) {
  console.log ( product.id);
  return (
  <Link to ={`/product/${product.id}`}> 

  <div className="shadow-lg rounded-md overflow-hidden bg-white flex flex-col">
   <img src={product.image} alt={ product.title}  className="w-full h-56 object-cover"loading='lazy' decoding='async'/>

   <div className="p-4 flex flex-col flex-grow">
    <h2  className="text-lg font-semibold my-2">
      {product.title.substring (0,25)+"..."}
    </h2>
    <p className="text-gray-600 text-sm flex-grow">{product.description .substring (0,70)+"..."}</p>
   <div>
   <p className="text-lg font-bold text-blue-600">${product.price}</p>
   <p > view details</p>
  </div>
   </div>
  </div>
  </Link>
  )
}
export default ProductCard; 