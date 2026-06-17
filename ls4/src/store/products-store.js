import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { $authApi } from "../api/axios";

export const getItems = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data?.data?.items)) return data.data.items;
  if (Array.isArray(data?.data?.basket)) return data.data.basket;
  if (Array.isArray(data?.data?.cart)) return data.data.cart;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.basket)) return data.basket;
  if (Array.isArray(data?.cart)) return data.cart;
  return [];
};

export const getProductId = (item) => {
  const product = item?.product || item?.productId;

  if (typeof product === "string") return product;
  if (product && typeof product === "object") return product._id || product.id;

  return (
    item?._id ||
    item?.id ||
    null
  );
};

export const getProduct = (item) => {
  if (item?.product && typeof item.product === "object") return item.product;
  if (item?.productId && typeof item.productId === "object") return item.productId;
  return item;
};

export const useProductsQuery = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data } = await $authApi.get("/products");
      return data;
    },
  });
};

export const useFavoritesQuery = () => {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      const { data } = await $authApi.get("/favorites");
      return data;
    },
  });
};

export const useBasketQuery = () => {
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const { data } = await $authApi.get("/cart");
      return data;
    },
  });
};

export const useToggleFavoriteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, isFavorite }) => {
      if (isFavorite) {
        const { data } = await $authApi.delete(`/favorites/${productId}`);
        return data;
      }

      const { data } = await $authApi.post("/favorites", { productId });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (error) => {
      if (error?.response?.status === 401) {
        message.warning("Сначала войдите в аккаунт");
        return;
      }

      message.error("Не удалось обновить избранное");
    },
  });
};

export const useAddToBasketMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId) => {
      const { data } = await $authApi.post("/cart", {
        productId,
        quantity: 1,
      });
      return data;
    },
    onSuccess: () => {
      message.success("Товар добавлен в корзину");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["basket"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      if (error?.response?.status === 401) {
        message.warning("Сначала войдите в аккаунт");
        return;
      }

      message.error("Не удалось добавить товар в корзину");
    },
  });
};

export const useDeleteFromBasketMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productId) => {
      const { data } = await $authApi.delete(`/cart/${productId}`);
      return data;
    },
    onSuccess: () => {
      message.success("Товар удален из корзины");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["basket"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      if (error?.response?.status === 401) {
        message.warning("Сначала войдите в аккаунт");
        return;
      }

      message.error("Не удалось удалить товар из корзины");
    },
  });
};
