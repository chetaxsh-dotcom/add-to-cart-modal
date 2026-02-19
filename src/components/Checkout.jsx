import React, { useState } from "react";

function Checkout({ cart, totalItems, totalPrice }) {
  const [isPaid, setIsPaid] = useState(false);
  const [method, setMethod] = useState("card");

  if (isPaid) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h1 className="text-3xl font-bold text-green-600">
          Payment Successful 🎉
        </h1>
        <p className="mt-4 text-gray-600">
          Thank you for your purchase!
        </p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          {/* Order Summary */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b py-3"
            >
              <span>
                {item.title} (x{item.quantity})
              </span>
              <span>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <div className="mt-6 font-bold text-lg">
            <p>Total Items: {totalItems}</p>
            <p>Total Price: ${totalPrice.toFixed(2)}</p>
          </div>

          {/* Payment Method */}
          <div className="mt-6">
            <h2 className="font-semibold mb-2">
              Select Payment Method:
            </h2>

            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="card">Credit / Debit Card</option>
              <option value="upi">UPI</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          {/* Fake Payment Button */}
          <button
            onClick={() => setIsPaid(true)}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded w-full hover:bg-green-700"
          >
            Confirm Payment
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
