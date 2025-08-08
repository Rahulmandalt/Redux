import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from'react-redux'

import { GiShoppingCart } from "react-icons/gi";

function Navbar() {

 const number = useSelector (store=> store.cart.cartIteme)
   const total = number.reduce((acc, curr) => acc + curr.quantity, 0)

  return (
    <div>
      <div className='bg-amber-50  shadow-lg flex text-black'>
        <p className=' text-2xl p-4 font-bold'>Redux</p>
        <ul className='flex absolute right-4 gap-40 font-bold py-4'>
          <Link to="/"><li>Home</li></Link> 
             <div className="badge badge-primary badge-xs text-black absolute right-1 top-1">{total}</div> 
         <li> <Link to="/cart"><GiShoppingCart  className='size-8'/>
      
        
          </Link>  </li> 
        </ul>
      </div>
      


      </div>
     
    
    
  )
}

export default Navbar
