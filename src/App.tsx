import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetail";
import CreateProduct from "./pages/CreateProduct";

const App: React.FC = () => {
  return (
    <div className=" bg-gray-50 text-gray-900 flex flex-col">
      {/* Навигация */}
      <nav className="bg-white shadow p-4 px-8 flex justify-between items-center">
        <Link
          to="/"
          className="font-semibold text-lg text-blue-600 hover:text-blue-700 transition"
        >
          Магазин
        </Link>

        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-500 transition">
            Главная
          </Link>
          <Link
            to="/create"
            className="text-gray-700 hover:text-blue-500 transition"
          >
            Добавить товар
          </Link>
        </div>
      </nav>

      {/* Контент */}
      <main className="p-6">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/create" element={<CreateProduct />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
