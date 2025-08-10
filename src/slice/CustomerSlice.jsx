import { createSlice } from "@reduxjs/toolkit";

const initialState=[];

const CustomerSlice = createSlice({
    name:'customer',
    initialState,
    reducers:{
        addCustomer(state,action){
            state.push(action.payload)
            console.log(state);
        },
        removeCustomer(state,action){
            let deleteIndex = action.payload;
            return state.filter((val,index) => index!=deleteIndex)
        }
    }
})

export const {addCustomer,removeCustomer} = CustomerSlice.actions;
export default CustomerSlice.reducer