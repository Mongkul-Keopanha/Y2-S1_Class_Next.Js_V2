"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "@/redux/features/cart/CartSlice";

export default function CartComponent() {
  const carts = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  return (
    <section className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header & Summary Bar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Shopping Cart
              <span className="ml-2 inline-flex items-center rounded-full bg-slate-100 px-3 py-0.5 text-sm font-semibold text-slate-700">
                {carts.totalQuantity}{" "}
                {carts.totalQuantity === 1 ? "item" : "items"}
              </span>
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Review your selected products before checkout
            </p>
          </div>

          <div className="flex items-center gap-6 border-t border-slate-100 pt-4 sm:border-t-0 sm:pt-0">
            <div className="text-left sm:text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Total Quantity
              </p>
              <p className="text-lg font-semibold text-slate-900">
                {carts.totalQuantity}
              </p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-left sm:text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Total Price
              </p>
              <p className="text-2xl font-bold text-rose-600">
                ${carts.totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Cart Items Grid (2 Columns Vertical Cards) or Empty State */}
        {carts.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="mb-4 h-12 w-12 text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h2 className="text-lg font-semibold text-slate-800">
              Your cart is empty
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add some products to see them listed here.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex items-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {carts.items.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
                {/* Product Image (Top) */}
                <div className="flex h-52 w-full items-center justify-center bg-slate-50 p-6">
                  <img
                    src={item.images?.[0]}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Details (Middle) */}
                <div className="flex flex-1 flex-col p-5">
                  <div>
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                      {item.category}
                    </span>
                    <h2 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-slate-800">
                      {item.title}
                    </h2>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="text-xl font-extrabold text-rose-600">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-slate-500">
                      Subtotal:{" "}
                      <strong className="text-slate-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Controls Footer: [- / +] & Remove */}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-3.5">
                  {/* Quantity Stepper (- / +) */}
                  <div className="inline-flex items-center overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                    <button
                      type="button"
                      onClick={() => dispatch(decrementQuantity(item.id))}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center text-base font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200">
                      −
                    </button>
                    <span className="min-w-[2.5rem] border-x border-slate-200 px-2 text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch(incrementQuantity(item.id))}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center text-base font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200">
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-600 ring-1 ring-rose-200 transition hover:bg-rose-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-400 sm:text-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
