import React from 'react'
import ProductGrid from'../Component/ProductGrid';
import Footer from '../Component/Footer'
import { useDispatch } from 'react-redux';
import { setSelectedCategory } from '../features/Product/ProductSlice';
const categories = [
"All",
"Music Instruments",
"Music Accessories",
"Computer Accessories",
 "Computers",

];
 function Home() {

  const dispatch =useDispatch();
  return (
    <div> 
      <div className="bg"></div>
      <div className="container mx-auto  my-10 px-4">
      <div className="flex gap-4">
        { categories.map ((cat) =>{
          return(
      <button 
      className ="bg-gray-300 py-2 px-4 rounded-md text-black active:scale-105 hover: bg- zinc-400 transition-all ease-in "  
      key ={cat}onClick={()=>dispatch(setSelectedCategory(cat))}
      >
     {cat}
      </button>
        ) 
 })}
      
    </div>
    <ProductGrid/>
    </div>
    <Footer/>
    </div>
  );
}

export default Home;

