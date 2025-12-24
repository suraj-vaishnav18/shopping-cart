"use client";

import CartList from "./components/CartList";
import { useState, useEffect } from "react";
import WishlistList from "./components/WishlistList";
import { products } from "../app/data/product";
import ProductCard from "./components/ProductCard";


export default function Home() {
  const [cart, setCart] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");


  useEffect(() => {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);

useEffect(() => {
  const savedWishlist = localStorage.getItem("wishlist");
  if (savedWishlist) {
    setWishlist(JSON.parse(savedWishlist));
  }
}, []);

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

    const removeFromCart = (index: number) => {
  setCart(cart.filter((_, i) => i !== index));
};

  const addToWishlist = (product: any) => {
  // duplicate avoid karne ke liye
  const exists = wishlist.find((item) => item.id === product.id);
  if (!exists) {
    setWishlist([...wishlist, product]);
  }
};

const removeFromWishlist = (index: number) => {
  setWishlist(wishlist.filter((_, i) => i !== index));
};


const moveToCart = (product: any) => {
  setCart([...cart, product]);
  setWishlist(wishlist.filter((item) => item.id !== product.id));
};


useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);


useEffect(() => {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);


const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase()) ||
  product.category.toLowerCase().includes(search.toLowerCase())
);

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sort === "low") return a.price - b.price;
  if (sort === "high") return b.price - a.price;
  return 0;
});



  return (
    <main className="min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">
        Shopping Cart App
      </h1>

    <div className="mb-8 flex flex-col items-center gap-3">
  <input
    type="text"
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full max-w-xl border px-4 py-2 rounded-md focus:outline-none focus:border-black"
  />

  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="border px-3 py-2 rounded-md"
  >
    <option value="">Sort</option>
    <option value="low">Low → High</option>
    <option value="high">High → Low</option>
  </select>
</div>



      <p className="text-center mb-6">
        Cart Items: {cart.length}
      </p>

   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
  {sortedProducts.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      onAddToCart={addToCart}
      onAddToWishlist={addToWishlist}
    />
  ))}
</div>

           <h2 className="text-2xl font-bold mt-10 mb-4">
        Cart
      </h2>

      <CartList cart={cart} onRemove={removeFromCart} />

      <h2 className="text-2xl font-bold mt-10 mb-4">
  Wishlist
</h2>

<WishlistList
  wishlist={wishlist}
  onRemove={removeFromWishlist}
  onMoveToCart={moveToCart}
/>

    </main>
  );
}
