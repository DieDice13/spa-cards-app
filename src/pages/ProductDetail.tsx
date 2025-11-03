import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../api/products";
import {
  setProducts,
  toggleLike,
  setLoading,
  setError,
} from "../features/products/actions";

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { items, loading, error } = useAppSelector((state) => state.products);
  const product = items.find((p) => p.id === Number(id));

  // Подгружаем данные, если стор пуст
  useEffect(() => {
    if (!items.length) {
      const loadProducts = async () => {
        try {
          dispatch(setLoading(true));
          const data = await fetchProducts();
          dispatch(setProducts(data));
        } catch {
          dispatch(setError("Ошибка загрузки товара"));
        } finally {
          dispatch(setLoading(false));
        }
      };
      loadProducts();
    }
  }, [dispatch, items.length]);

  if (loading) return <p className="text-center mt-8">Загрузка...</p>;
  if (error) return <p className="text-center text-red-500 mt-8">{error}</p>;
  if (!product)
    return (
      <div className="text-center mt-20">
        <p className="text-gray-600 text-lg mb-4">Товар не найден</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-lg bg-blue-100 text-blue-800 border border-blue-400 hover:bg-blue-200 transition"
        >
          Назад
        </button>
      </div>
    );

  return (
    <main className="w-full min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row gap-8">
        <div className="flex-1 flex justify-center items-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {product.title}
            </h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-2xl font-semibold text-blue-600 mb-6">
              ${product.price}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => dispatch(toggleLike(product.id))}
              className={`px-5 py-2 rounded-lg font-medium transition-all duration-200 border shadow-sm ${
                product.liked
                  ? "bg-blue-100 text-blue-800 border-blue-400 hover:bg-blue-200"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {product.liked ? "Убрать из избранного" : "В избранное"}
            </button>

            <button
              onClick={() => navigate(-1)}
              className="px-5 py-2 rounded-lg font-medium transition-all duration-200 border shadow-sm bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
            >
              Назад
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
