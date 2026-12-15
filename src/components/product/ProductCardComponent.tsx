"use client";

import { addToCart, ItemType } from "@/redux/features/cart/CartSlice";
import { useAppDispatch } from "@/redux/hooks";

export default function ProductCardComponent({
  id,
  images,
  title,
  category,
  price,
  quantity,
}: ItemType) {

  const dispatch = useAppDispatch();

  return (
    <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:flex-row sm:items-center sm:gap-5">
      {/* Product Image */}
      <div className="relative flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3 sm:h-36 sm:w-36 md:h-40 md:w-40">
        <img
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          src={images?.[0]}
          alt={title}
        />
      </div>

      {/* Product Info */}
      <div className="mt-4 flex min-w-0 flex-1 flex-col justify-between sm:mt-0 sm:h-full">
        <div>
          {/* Category Badge */}
          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            {category}
          </span>

          {/* Title */}
          <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-slate-800 transition-colors group-hover:text-slate-950 md:text-lg">
            {title}
          </h3>
        </div>

        {/* Price & Action Button */}
        <div className="mt-4 flex flex-col gap-3 sm:mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold tracking-tight text-rose-600 md:text-2xl">
              ${price.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              dispatch(
                addToCart({
                  id,
                  title,
                  images,
                  category,
                  price,
                  quantity,
                })
              )
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 active:scale-[0.98] sm:text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 md:h-5 md:w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}