"use client";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
};

type Props = {
  wishlist: Product[];
  onRemove: (index: number) => void;
  onMoveToCart: (product: Product) => void;
};

export default function WishlistList({
  wishlist,
  onRemove,
  onMoveToCart,
}: Props) {
  if (wishlist.length === 0) {
    return <p className="text-gray-500">Wishlist is empty</p>;
  }

  return (
    <ul className="space-y-3">
      {wishlist.map((item, index) => (
        <li
          key={index}
          className="flex justify-between items-center border p-3 rounded"
        >
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm">₹ {item.price}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onMoveToCart(item)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Move to Cart
            </button>

            <button
              onClick={() => onRemove(index)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
