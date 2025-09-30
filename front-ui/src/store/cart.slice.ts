
import { fromStorage, inStorage, removeStorage } from "@/library/functions"
import type { CartState } from "@/library/interfaces"
import { createSlice } from "@reduxjs/toolkit"



const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        value: JSON.parse(fromStorage('mernfcart') || `{}`)
    } as CartState,
    reducers: {
       setCart: (state, action) => {
           state.value =action.payload
           inStorage('mernfcart' , JSON.stringify(action.payload), true)
       },
       clearCart: (state) => {
        state.value= {}
        removeStorage('mernfcart')
       },
    }
})

export default cartSlice.reducer

export const {setCart, clearCart} = cartSlice.actions