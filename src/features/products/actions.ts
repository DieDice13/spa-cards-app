import type { Product, FilterType, ProductAction } from "./types";
import {
  SET_PRODUCTS,
  TOGGLE_LIKE,
  DELETE_PRODUCT,
  ADD_PRODUCT,
  SET_FILTER,
  SET_LOADING,
  SET_ERROR,
} from "./types";

export const setProducts = (products: Product[]): ProductAction => ({
  type: SET_PRODUCTS,
  payload: products,
});

export const toggleLike = (id: number): ProductAction => ({
  type: TOGGLE_LIKE,
  payload: id,
});

export const deleteProduct = (id: number): ProductAction => ({
  type: DELETE_PRODUCT,
  payload: id,
});

export const addProduct = (product: Product): ProductAction => ({
  type: ADD_PRODUCT,
  payload: product,
});

export const setFilter = (filter: FilterType): ProductAction => ({
  type: SET_FILTER,
  payload: filter,
});

export const setLoading = (loading: boolean): ProductAction => ({
  type: SET_LOADING,
  payload: loading,
});

export const setError = (error: string | null): ProductAction => ({
  type: SET_ERROR,
  payload: error,
});
