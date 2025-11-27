'use client'

import { configureStore } from "@reduxjs/toolkit";
import cakeReducer  from "@/services/features/cake/cakeSlice";
import iceCreamReducer from "@/services/features/ice-cream/iceCreamSlice"
import userReducer from "@/services/features/user/userSlice"

const store = configureStore({
    reducer: {
        cake: cakeReducer,
        iceCream: iceCreamReducer,
        user: userReducer
    },
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
});


export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;