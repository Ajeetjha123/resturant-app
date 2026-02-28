import { create } from "domain";
import { createJSONStorage, persist } from "zustand/middleware";

export const useCartStore = create<any>()(persist((set) => ({
cart: [],

}), {name: 'cart-item', storage: createJSONStorage(() =>localStorage)}))