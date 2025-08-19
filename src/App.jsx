import React from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Home from "./pages/Home"
import Productdetails from "./pages/Productdetails"
import Cartpage from "./pages/Cartpage"
import Navbar from './Component/Navbar';
import {store} from "./App/Store";
import { Provider } from 'react-redux';

function App() {
  return (
    <Provider store ={store}>
    <BrowserRouter >
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
          <Route path="/Product/:id" element={<Productdetails/>}/>
              <Route path="/cart" element={<Cartpage/>}/>

   
    </Routes>
    </BrowserRouter>
   </Provider>
  )
}
export default  App;