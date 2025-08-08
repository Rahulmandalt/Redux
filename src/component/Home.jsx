import React from 'react'
import items from './Data'
import { useDispatch } from 'react-redux'
import { addItems } from "../Redux/cartSlice"
import { GiShoppingCart } from "react-icons/gi";
function Home() {
  const dispatch = useDispatch()

  return (
    <div className='grid grid-cols-1   md:grid-cols-4 m-4'>
    {
        items.map((p)=>{ 
            return(
                <div  key={p.id} >
                <div  className="card bg-base-100 w-75 shadow-sm text-black rounded-b-lg my-3">
  <figure className="px-10 pt-10">
    <img className="object-cover h-50"
      src={p.img}
      alt="Shoes"
     
       />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{p.type}</h2>
    <p>{p.description}</p>
    <div className="card-actions">
        <p className=' text-blue-600 absolute left-2 font-bold text-xl py-2'>₹{p.price}</p>
      <button  onClick={()=>dispatch(addItems(p))} className="btn btn-primary text-black"><GiShoppingCart className='size-6'/> Add to Cart</button>
    </div>
  </div>
</div>
                </ div>
            )
        })
    }
    </div>
  )
}

export default Home
