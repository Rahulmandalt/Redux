import { createSlice } from "@reduxjs/toolkit";

const create = createSlice({

name: 'cart',
initialState:{
    cartIteme:[]
},

reducers: {

addItems: (state, action) =>{
    const item = action.payload
    const exist = state.cartIteme.find((p)=> p.id===item.id)
    if(exist){
        exist.quantity +=1
    }else{
        state.cartIteme.push({...item, quantity:1  })
    }
     
     
},

remoeItems: (state, action)=>{
const itemId = action.payload
state.cartIteme = state.cartIteme.filter(p=>p.id!== itemId)

},

increaseQuantity: (state, action)=>{
const items = state.cartIteme.find(p=> p.id===action.payload)
if(items){
    items.quantity +=1
}

},

decreaseQuantity: (state, action)=>{
    const items = state.cartIteme.find(p=> p.id == action.payload)
    if(items){
        if(items.quantity > 1){
            items.quantity -=1
        }else{
            state.cartIteme = state.cartIteme.filter(p=>p.id !== action.payload)
        }
    }
}

}

})

export const {addItems,remoeItems,increaseQuantity,decreaseQuantity} = create.actions


export default create.reducer;