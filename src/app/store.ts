import { legacy_createStore as createStore, combineReducers } from "redux";
import { productsReducer } from "../features/products/reducers";
import type { ProductAction } from "../features/products/types";
import type { Dispatch } from "redux";

const rootReducer = combineReducers({
  products: productsReducer,
});

export const store = createStore(rootReducer);

// Тип для всего состояния
export type RootState = ReturnType<typeof rootReducer>;

// Тип для dispatch
export type AppDispatch = Dispatch<ProductAction>;
