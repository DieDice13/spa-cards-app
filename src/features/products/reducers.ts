import type { ProductsState, ProductAction } from "./types";
import {
  SET_PRODUCTS,
  TOGGLE_LIKE,
  DELETE_PRODUCT,
  ADD_PRODUCT,
  SET_FILTER,
  SET_LOADING,
  SET_ERROR,
} from "./types";

const initialState: ProductsState = {
  items: [],
  filter: "all",
  loading: false,
  error: null,
};

export function productsReducer(
  state = initialState,
  action: ProductAction
): ProductsState {
  switch (action.type) {
    case SET_LOADING:
      return { ...state, loading: action.payload };

    case SET_ERROR:
      return { ...state, error: action.payload };

    case SET_PRODUCTS:
      return { ...state, items: action.payload, loading: false };

    case TOGGLE_LIKE:
      return {
        ...state,
        items: state.items.map((p) =>
          p.id === action.payload ? { ...p, liked: !p.liked } : p
        ),
      };

    case DELETE_PRODUCT:
      return {
        ...state,
        items: state.items.filter((p) => p.id !== action.payload),
      };

    case ADD_PRODUCT:
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case SET_FILTER:
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}
