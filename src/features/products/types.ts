// Тип продукта (Fake Store API)
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  liked?: boolean;
}

// Тип фильтра
export type FilterType = "all" | "favorites";

// Состояние модуля
export interface ProductsState {
  items: Product[];
  filter: FilterType;
  loading: boolean;
  error: string | null;
}

// Константы действий
export const SET_PRODUCTS = "SET_PRODUCTS";
export const TOGGLE_LIKE = "TOGGLE_LIKE";
export const DELETE_PRODUCT = "DELETE_PRODUCT";
export const ADD_PRODUCT = "ADD_PRODUCT";
export const SET_FILTER = "SET_FILTER";
export const SET_LOADING = "SET_LOADING";
export const SET_ERROR = "SET_ERROR";

// Типы действий
interface SetProductsAction {
  type: typeof SET_PRODUCTS;
  payload: Product[];
}

interface ToggleLikeAction {
  type: typeof TOGGLE_LIKE;
  payload: number;
}

interface DeleteProductAction {
  type: typeof DELETE_PRODUCT;
  payload: number;
}

interface AddProductAction {
  type: typeof ADD_PRODUCT;
  payload: Product;
}

interface SetFilterAction {
  type: typeof SET_FILTER;
  payload: FilterType;
}

interface SetLoadingAction {
  type: typeof SET_LOADING;
  payload: boolean;
}

interface SetErrorAction {
  type: typeof SET_ERROR;
  payload: string | null;
}

export type ProductAction =
  | SetProductsAction
  | ToggleLikeAction
  | DeleteProductAction
  | AddProductAction
  | SetFilterAction
  | SetLoadingAction
  | SetErrorAction;
