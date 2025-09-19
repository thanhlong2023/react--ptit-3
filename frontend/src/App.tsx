import React, { useEffect, useState } from "react";
import axios from "axios";

type Product = {
  id: number;
  name: string;
  price: number;
};

const API_URL = "http://localhost:4000/products";

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [newProduct, setNewProduct] = useState({ name: "", price: "" });

  const fetchProducts = async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price) return;
    await axios.post(API_URL, {
      name: newProduct.name,
      price: parseFloat(newProduct.price),
    });
    setNewProduct({ name: "", price: "" });
    fetchProducts();
  };

  const deleteProduct = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchProducts();
  };

  const updateProduct = async (id: number, name: string, price: number) => {
    await axios.put(`${API_URL}/${id}`, { name, price });
    fetchProducts();
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Quản lý sản phẩm</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          className="border p-2 flex-1"
        />
        <input
          type="number"
          placeholder="Giá"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
          className="border p-2 w-24"
        />
        <button
          onClick={addProduct}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Thêm
        </button>
      </div>

      <ul>
        {products.map((p) => (
          <li
            key={p.id}
            className="flex justify-between border-b py-2 items-center"
          >
            <span>
              {p.name} - ${p.price}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  updateProduct(p.id, p.name + " (Edited)", p.price + 100)
                }
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Sửa
              </button>
              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Xóa
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
