import React from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "../app/hooks";
import { addProduct } from "../features/products/actions";
import { useNavigate } from "react-router-dom";
import type { Product } from "../features/products/types";

interface FormValues {
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const CreateProduct: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      image: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    const newProduct: Product = {
      id: Date.now(), // простая уникальность
      title: data.title,
      description: data.description,
      price: Number(data.price),
      image: data.image || "https://via.placeholder.com/200x200",
      category: data.category,
      liked: false,
    };

    dispatch(addProduct(newProduct));
    navigate("/"); // после добавления — на список
  };

  return (
    <main className="w-full min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Добавить новый товар
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Название
            </label>
            <input
              {...register("title", { required: "Введите название товара" })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Например, iPhone 15"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Описание
            </label>
            <textarea
              {...register("description", {
                required: "Введите описание",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Краткое описание товара"
              rows={3}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Цена ($)
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price", {
                required: "Введите цену",
                min: { value: 0.01, message: "Цена должна быть больше 0" },
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Например, 999"
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Категория
            </label>
            <input
              {...register("category", { required: "Введите категорию" })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Например, electronics"
            />
            {errors.category && (
              <p className="text-red-500 text-sm mt-1">
                {errors.category.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ссылка на изображение
            </label>
            <input
              {...register("image")}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Добавить
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreateProduct;
