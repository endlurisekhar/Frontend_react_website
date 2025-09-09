import { configureStore } from "@reduxjs/toolkit";
import abc from './counterSlice'


export const store=configureStore({
    reducer:{
        counter:abc
    }
})
