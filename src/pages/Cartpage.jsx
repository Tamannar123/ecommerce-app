import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart, updateQuantity } from "../features/Product/cart/cartSlice";
import { Minus } from "lucide-react";

import { Trash2 } from "lucide-react";
import { Plus } from "lucide-react";

function Cartpage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  console.log(cartItems)

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2>Your Cart is Empty</h2>
          <p className="text-gray-600 mb-4">
            Add Some Products to your cart to see them here
          </p>

          <Link
            to="/"
            className="inline-block bg-zinc-200 px-6 py-2 rounded-lg hover:bg-zinc-300"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (


    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8">Shopping Cart</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 shadow-md p-4 rounded-md">
          {cartItems.map((item) => (
            <>
              <div key={item.id} className="flex justify-between py-2 border-b">
                <Link to={`/product/${item.title}`}>
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded" />
                </Link>
                <div className=" flex-1">
                  <Link to={`/product/${item.id}`} className="font-semibold hover:text-blue-600">
                    {item.title}
                  </Link>
                  <p className="text-gray-600">${item.price}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button className="p-1 rounde-full hover:bg-gray-500" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(0, item.quantity - 1) }))}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button className="p-1 rounded-full hover:bg-gray-500" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity}))}>
                    <Plus size={16} />
                    </button>
                  </div>

                  <div className="ml-4 text-red-500 hover:text-red-700  cursor-pointer" onClick={() => dispatch(removeFromCart(item.id))}>
                    <Trash2 size={20} />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

              </div>
            </ >
          ))}
        </div >


        <div className="lg:col-span-1 shadow-md p-4 rounded-md">
          <div className="bg-white shadow-md p-6 rounded-md">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Sub Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="border-t pt-2 font-bold flex justify-between">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div >
    </div >
  );
}

export default Cartpage;
