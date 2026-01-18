import { useEffect, useState } from "react";
import { useCartStore } from "../store/useCartStore";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, addToCart, removeFromCart, clearCart, reduceQnt } =
    useCartStore();
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const tax = subtotal * 0.07;
    const shipping = subtotal > 0 ? 100 : 0;
    const all = subtotal + tax + shipping;
    setTotal(all);
  }, [cart]);
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 transition-opacity ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[360px] bg-white shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h2 className="text-lg font-bold">Cart</h2>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1 rounded border hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3 overflow-auto h-[calc(100%-160px)]">
          {cart.length === 0 ? (
            <div className="text-gray-500">Your cart is empty.</div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className="border rounded-lg p-3 flex items-start justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="font-semibold">{item.product.name}</div>
                  <div className="text-sm text-gray-600">
                    ${item.product.price.toFixed(2)}
                  </div>

                  {/* Qty controls */}
                  <div className="mt-2 flex items-center gap-2">
                    <div className="min-w-8 text-center">{item.quantity}</div>

                    <button
                      onClick={() => addToCart(item.product)}
                      className="w-8 h-8 rounded border hover:bg-gray-100"
                      aria-label="increase"
                    >
                      +
                    </button>
                    <button
                      onClick={() => reduceQnt(item.product.id)}
                      className="w-8 h-8 rounded border hover:bg-gray-100"
                      aria-label="increase"
                    >
                      -
                    </button>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="ml-auto text-sm px-2 py-1 rounded border hover:bg-gray-100"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* Line total */}
                <div className="text-right font-semibold">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary */}
        <div className="border-t p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Total: {total}</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={clearCart}
              className="flex-1 px-3 py-2 rounded border hover:bg-gray-100"
              disabled={cart.length === 0}
            >
              Clear
            </button>

            <button
              className="flex-1 px-3 py-2 rounded bg-black text-white hover:bg-black/90"
              disabled={cart.length === 0}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
