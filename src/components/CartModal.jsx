import React from "react";
import { useNavigate } from "react-router-dom";

function CartModal({
  cart,
  totalItems,
  totalPrice,
  onClose,
  increaseQty,
  decreaseQty,
  removeFromCart,
}) {
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose(); // close modal first
    navigate("/checkout"); // go to checkout page
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-3xl p-6 rounded-lg relative max-h-[90vh] overflow-y-auto">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-red-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />

                  <div>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-sm text-gray-600">
                      ${item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="px-2 bg-gray-300 rounded"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Totals */}
            <div className="mt-6">
              <p className="font-semibold">
                Total Items: {totalItems}
              </p>
              <p className="font-semibold">
                Total Price: ${totalPrice.toFixed(2)}
              </p>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="mt-6 bg-black text-white px-6 py-3 rounded w-full hover:bg-gray-800"
            >
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
