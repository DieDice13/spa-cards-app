import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  setProducts,
  setLoading,
  setError,
  setFilter,
  toggleLike,
  deleteProduct,
} from "../features/products/actions";
import { fetchProducts } from "../api/products";
import ProductCard from "../components/ProductCard";

const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, filter, loading, error } = useAppSelector(
    (state) => state.products
  );

  useEffect(() => {
    const loadProducts = async () => {
      try {
        dispatch(setLoading(true));
        const data = await fetchProducts();
        dispatch(setProducts(data));
      } catch {
        dispatch(setError("Не удалось загрузить товары"));
      } finally {
        dispatch(setLoading(false));
      }
    };

    if (items.length === 0) loadProducts();
  }, [dispatch, items.length]);

  const filteredItems =
    filter === "favorites" ? items.filter((p) => p.liked) : items;

  if (loading)
    return <p className="text-center mt-8 text-gray-600">Загрузка...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">{error}</p>;

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col w-full min-w-0">
      <section className="px-10 py-10 w-full">
        {/* Заголовок и фильтры */}
        <div className="flex flex-wrap justify-between items-center mb-8 w-full">
          <h1 className="text-3xl font-bold text-gray-800">
            {filter === "favorites" ? "Избранные товары" : "Список товаров"}
          </h1>

          <div className="flex gap-3">
            <button
              onClick={() => dispatch(setFilter("all"))}
              className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 border shadow-sm ${
                filter === "all"
                  ? "bg-blue-100 text-blue-800 border-blue-400"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              Все
            </button>

            <button
              onClick={() => dispatch(setFilter("favorites"))}
              className={`px-5 py-2 rounded-xl font-medium transition-all duration-200 border shadow-sm ${
                filter === "favorites"
                  ? "bg-blue-100 text-blue-800 border-blue-400"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              Избранное
            </button>
          </div>
        </div>

        {/* Сетка товаров */}
        <div
          className="grid gap-6 w-full min-h-[60vh] justify-start items-start"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          }}
        >
          {filteredItems.length > 0 ? (
            filteredItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onLike={() => dispatch(toggleLike(product.id))}
                onDelete={() => dispatch(deleteProduct(product.id))}
              />
            ))
          ) : (
            <div className="col-span-full w-full flex items-center justify-center">
              <div className="w-full border border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-white shadow-sm py-20">
                <p className="text-gray-500 text-lg">
                  {filter === "favorites"
                    ? "В избранных пока пусто"
                    : "Товаров пока нет"}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ProductList;
