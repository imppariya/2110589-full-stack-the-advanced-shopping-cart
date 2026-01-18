import { useState } from "react";
import CartDrawer from "./CartDrawer";
import { useCartStore } from "../store/useCartStore";
export default function ProductCard() {
  const baseProducts = [
    "Apple",
    "Banana",
    "Orange",
    "Grape",
    "Mango",
    "Pineapple",
    "Strawberry",
    "Blueberry",
    "Watermelon",
    "Papaya",
    "Kiwi",
    "Peach",
    "Cherry",
    "Pear",
    "Lemon",
    "Avocado",
    "Coconut",
    "Dragon Fruit",
    "Guava",
    "Lychee",
  ];

  const products = Array.from({ length: 150 }, (_, i) => {
    const base = baseProducts[i % baseProducts.length];

    return {
      id: i + 1,
      name: `${base} ${i + 1}`,
      price: Number((Math.random() * 5 + 0.5).toFixed(2)),
      detail: `Fresh ${base.toLowerCase()} product number ${i + 1}.`,
    };
  });
  const [isOpen, setIsOpen] = useState(false);
  const addToCart = useCartStore((s) => s.addToCart);
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 rounded bg-black text-white"
        >
          Open Cart
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border rounded p-4">
            <div className="font-semibold">{p.name}</div>
            <div className="text-gray-600">${p.price}</div>
            <p className="text-sm text-gray-500">{p.detail}</p>

            <button
              onClick={() => addToCart(p)}
              className="mt-3 w-full px-3 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>

      <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
