"use client";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

type Props = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
}: Props) {
  return (
    <div className="rounded-2xl border border-gray-300 bg-white p-5 shadow-sm hover:shadow-xl transition duration-300 ">
      <div className="relative flex h-56 w-full items-center justify-center rounded-xl bg-white overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.title}
          className="max-h-44 w-auto object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>
      <h2 className="text-xl font-semibold">{product.title}</h2>
      <p className="text-sm text-gray-500 mb-1">Category: {product.category}</p>
      <p className="text-xl font-bold text-black mb-4">₹ {product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="w-full rounded-xl bg-black py-2 text-white font-semibold hover:bg-gray-900 transition"
      >
        Add to Cart
      </button>

      <button
        onClick={() => onAddToWishlist(product)}
        className="mt-2 w-full rounded-xl border border-gray-300 py-2 text-gray-700 hover:bg-gray-100 transition"
      >
        ❤️ Add to Wishlist
      </button>
    </div>
  );
}
