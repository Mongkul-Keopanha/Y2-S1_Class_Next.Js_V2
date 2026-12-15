// Functionality: addToCart, removeFromCart, incrementQuantity, decrementQuantity
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// from DUMMY API
export type ItemType = {
  id: number;
  title: string;
  category: string;
  price: number;
  images: string[];
  quantity?: number;
};

export type CartItemType = Omit<ItemType, "quantity"> & {
  quantity: number;
};

interface CartInfer {
  items: CartItemType[];
  totalPrice: number;
  totalQuantity: number;
}

const initialState: CartInfer = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //* add to cart
    addToCart: (state, action: PayloadAction<ItemType>) => {
      const itemExist = state.items.find(
        (proId) => proId.id === action.payload.id,
      );

      if (itemExist) {
        itemExist.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.totalPrice = Number(
        (state.totalPrice + action.payload.price).toFixed(2),
      );
      state.totalQuantity += 1;
    },

    //* បូកថែមម្តង ១
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const itemExist = state.items.find((item) => item.id === action.payload);
      if (!itemExist) return;

      itemExist.quantity += 1;
      state.totalQuantity += 1;
      state.totalPrice = Number(
        (state.totalPrice + itemExist.price).toFixed(2),
      );
    },

    //* ដកចេញម្តង ១ (បើនៅសល់ ១ ចុចដកទៀតគឺលុបចេញពី Cart តែម្តង)
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const itemExist = state.items.find((item) => item.id === action.payload);
      if (!itemExist) return;

      if (itemExist.quantity > 1) {
        itemExist.quantity -= 1;
      } else {
        state.items = state.items.filter((item) => item.id !== action.payload);
      }

      state.totalQuantity = Math.max(0, state.totalQuantity - 1);
      state.totalPrice = Math.max(
        0,
        Number((state.totalPrice - itemExist.price).toFixed(2)),
      );
    },

    //* remove from cart (លុបទំនិញនោះទាំងស្រុង)
    removeFromCart: (state, action: PayloadAction<number>) => {
      const itemExist = state.items.find((item) => item.id === action.payload);
      if (!itemExist) return;

      state.totalQuantity = Math.max(
        0,
        state.totalQuantity - itemExist.quantity,
      );
      state.totalPrice = Math.max(
        0,
        Number(
          (state.totalPrice - itemExist.price * itemExist.quantity).toFixed(2),
        ),
      );

      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
