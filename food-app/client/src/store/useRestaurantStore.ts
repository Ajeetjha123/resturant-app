import axios from "axios";
import { toast } from "sonner";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
const API_END_POINT = "http://localhost:8080/api/v1/restaurant";
axios.defaults.withCredentials = true;
export const useRestaurantStore = create<any>()(
  persist(
    (set, get) => ({
      loading: false,
      restaurant: null,
      searchrestaurant: null,
      appliedFilter: [],
      singleRestaurant: null,
      restaurantOrder: [],

      createRestaurant: async (formData: FormData) => {
        try {
          const response = await axios.post(`${API_END_POINT}/`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
          if (response.data.success) {
            toast.success(response.data.message);
          }
        } catch (error: any) {
          toast.error(error.respose.data.message);
        } finally {
          set({ loading: false });
        }
      },

      getRestaurant: async () => {
        try {
          set({ loading: true });
          const response = await axios.get(`${API_END_POINT}/`);
          if (response.data.success) {
            set({ restaurant: response.data.restaurant });
          }
        } catch (error: any) {
          if (error.response.status === 401) {
            toast.error("You are not authorized to access this page");
          }
        } finally {
          set({ loading: false });
        }
      },
      updaterestaurant: async (formData: FormData) => {
        try {
          const response = await axios.put(`${API_END_POINT}/`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
          if (response.data.success) {
            toast.success(response.data.message);
          }
        } catch (error: any) {
          toast.error(error.response.data.message);
        } finally {
          set({ loading: false });
        }
      },
      searchReastaurant: async (
        searchText: string,
        searchQuery: string,
        selectedCuisines: any
      ) => {
        try {
          set({ loading: true });
          const params = new URLSearchParams();
          params.set("searchQuery", searchQuery);
          params.set("selectedCuisines", selectedCuisines.join(","));
          const response = await axios.get(
            `${API_END_POINT}/search/${searchText}?searchQuery=${searchQuery}?${params.toString()}`
          );
          if (response.data.success) {
            set({ searchrestaurant: response.data });
          }
        } catch (error: any) {
          toast.error(error.response.data.message);
        } finally {
          set({ loading: false });
        }
      },
      addMenuTORestaurant: async (menu: any) => {
        set((state: any) => ({
          restaurant: state.restaruant
            ? { ...state.restaurant, menus: [...state.restaurant.menus, menu] }
            : null,
        }));
      },
      updateMenuToRestaurant: async (updateMenu: any) => {
        set((state: any) => {
          if (state.restaurant) {
            const updatedMenuList = state.restaurant.menus.map((menu: any) =>
              menu._id === updateMenu._id ? updateMenu : menu
            );
            return {
              restaurant: {
                ...state.restaurant,
                menus: updatedMenuList,
              },
            };
          }
          return state;
        });
      },
      setAppliedFilter: (value: string) => {
        set((state: any) => {
          const isAlreadyApplied = state.appliedFilter.includes(value);
          const updateFilter = isAlreadyApplied
            ? state.appliedFilter.filter((item: any) => item != value)
            : [...state.appliedFilter, value];
          return { appliedFilter: updateFilter };
        });
      },
      resetAppliedFilter: () => {
        set({ appliedFilter: [] });
      },
      getSingleRestaurant: async (restaurantId: string) => {
        try {
          const response = await axios.get(`${API_END_POINT}/${restaurantId}`);
          if (response.data.success) {
            set({ singleRestaurant: response.data.restaurant });
          }
        } catch (error) {}
      },
      getRestaurantOrder: async () => {
        try {
          const response = await axios.get(`${API_END_POINT}/order`);
          if (response.data.success) {
            set({ restaurantOrder: response.data.orders });
          }
        } catch (error) {
          console.log(error);
        }
      },
      updateRestaurantOrder: async (orderId: string, status: string) => {
        try {
          const response = await axios.put(
            `${API_END_POINT}/order/${orderId}/status`,
            { status },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          if (response.data.success) {
            const updatedOrder = get().restaurantOrder.map((order: any) => {
              return order._id === orderId
                ? { ...order, status: response.data.status }
                : order;
            });
            set({ restauranOrder: updatedOrder });
            toast.success(response.data.message);
          }
        } catch (error: any) {
          toast.error(error.response.data.message);
        }
      },
    }),
    { name: "restaurant-name", storage: createJSONStorage(() => localStorage) }
  )
);
