import { configureStore } from '@reduxjs/toolKit';
import cartReducer from './cartSlice';
const store = configureStore({
 reducer: {
 cart: cartReducer,
 },
});
export default store;