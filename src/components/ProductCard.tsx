import React from "react";
import type { Product } from "../features/products/types";
import { useNavigate } from "react-router-dom";
import { AiOutlineHeart, AiFillHeart, AiOutlineDelete } from "react-icons/ai";

interface Props {
  product: Product;
  onLike: () => void;
  onDelete: () => void;
}

const ProductCard: React.FC<Props> = ({ product, onLike, onDelete }) => {
  const navigate = useNavigate();

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    navigate(`/products/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="
        relative bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden
        hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer
        h-[344px] flex flex-col
      "
    >
      {/* Картинка */}
      <div className="bg-gray-50 flex justify-center items-center h-40 py-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {/* Контент */}
      <div className="p-4 flex-1 flex flex-col gap-2 overflow-hidden">
        <h2 className="font-semibold text-sm text-gray-900 line-clamp-2">
          {product.title}
        </h2>
        <p className="text-gray-500 text-xs line-clamp-2">
          {product.description}
        </p>

        {/* Toolbar: цена + действия */}
        <div className="mt-auto flex items-center justify-between">
          <p className="text-blue-600 font-semibold text-sm">
            ${product.price}
          </p>
          <div className="flex gap-2">
            <button
              onClick={onLike}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              {product.liked ? (
                <AiFillHeart className="text-red-500 text-base" />
              ) : (
                <AiOutlineHeart className="text-gray-600 text-base" />
              )}
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-full bg-gray-100 hover:bg-red-100 transition"
            >
              <AiOutlineDelete className="text-gray-600 hover:text-red-600 text-base" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
