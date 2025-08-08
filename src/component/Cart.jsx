import React from "react";
 import { useSelector,useDispatch } from "react-redux";
 import { remoeItems,increaseQuantity,decreaseQuantity } from "../Redux/cartSlice";




function Cart() {
  

  const dispatch = useDispatch()

const cartitems = useSelector((store)=> store.cart.cartIteme)
   console.log(cartitems);

  return (
    <div>
    {cartitems.map((p)=>{
      return (
        <>
        <div className="card card-side bg-base-100 shadow-sm text-black h-60 m-3">
  <figure>
    <img
      src={p.img}
      alt="Movie" />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-yellow-400">{p.type}</h2>
    <h2 className="card-title">{p.model}</h2>
    <h2 className="card-title">color: {p.color}</h2>
    <p>{p.description}</p>
    <div className="card-actions justify-end">
              <p className=' text-blue-600  font-bold text-xl'>₹{p.price}</p>
              <div className="flex gap-2" >

                <button onClick={()=>dispatch(decreaseQuantity(p.id))} className="btn btn-primary text-black">-</button>
                <p className="font-bold py-2">{p.quantity}</p>
                <button onClick={()=>dispatch(increaseQuantity(p.id))} className="btn btn-primary text-black">+</button>
              </div>
              

      <button onClick={()=>dispatch(remoeItems(p.id))} className="btn btn-primary text-black">REMOVE</button>
    </div>
  </div>
</div>
        </>
      )
    })}
    </div>
  );
}

export default Cart;
