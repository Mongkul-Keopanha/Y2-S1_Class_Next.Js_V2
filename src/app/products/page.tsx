import ProductCardComponent from "@/components/product/ProductCardComponent";
import { ItemType } from "@/redux/features/cart/CartSlice";
import Link from "next/link";
import React from "react";

async function getData(): Promise<ItemType[]> {
  const res = await fetch(`${process.env.DUMMY_BASE_URL}/products`);
  const productData = await res.json();
  return productData.products;
}

export default async function ProductPage() {
  const data = await getData();

  return (
    <section className="container mx-auto p-4 sm:p-6">
      {/* ប៊ូតុង Cart នៅចំកណ្តាលខាងលើដាច់ដោយឡែក */}
      <div className="mb-6 flex justify-center">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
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
          Cart
        </Link>
      </div>

      {/* ផលិតផលទាំងអស់ធ្លាក់មកក្រោមជា Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {data?.map(({ id, images, title, category, price, quantity }) => (
          <ProductCardComponent
            key={id}
            id={id}
            images={images}
            title={title}
            category={category}
            price={price}
            quantity={quantity}
          />
        ))}
      </div>
    </section>
  );
}