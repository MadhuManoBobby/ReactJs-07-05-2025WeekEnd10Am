import { configureStore } from "@reduxjs/toolkit";
import CustomerReducer from './slice/CustomerSlice'
export const Store = configureStore({
    devTools:true,
    reducer:{
        customers: CustomerReducer
    }
})