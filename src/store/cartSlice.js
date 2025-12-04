import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const payload = action.payload;
            const product = payload && payload.product ? payload.product : payload;
            const size = payload && payload.size ? payload.size : 42;

            const existingItem = state.items.find(
                (item) => item.product.id === product.id && item.size === size
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    product: product,
                    size: size,
                    quantity: 1,
                });
            }
        },
        increaseQuantity: (state, action) => {
            const payload = action.payload;
            const productId = payload && payload.productId ? payload.productId : payload;
            const size = payload && payload.size ? payload.size : undefined;

            const item = size
                ? state.items.find((it) => it.product.id === productId && it.size === size)
                : state.items.find((it) => it.product.id === productId);

            if (item) {
                item.quantity += 1;
            }
        },
        decreaseQuantity: (state, action) => {
            const payload = action.payload;
            const productId = payload && payload.productId ? payload.productId : payload;
            const size = payload && payload.size ? payload.size : undefined;

            const item = size
                ? state.items.find((it) => it.product.id === productId && it.size === size)
                : state.items.find((it) => it.product.id === productId);

            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                } else {
                    if (size) {
                        state.items = state.items.filter((it) => !(it.product.id === productId && it.size === size));
                    } else {
                        state.items = state.items.filter((it) => it.product.id !== productId);
                    }
                }
            }
        },
    },
});

export const { addToCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
