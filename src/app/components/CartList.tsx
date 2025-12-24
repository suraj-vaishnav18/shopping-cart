"use client";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
};

type Props = {
  cart: Product[];
  onRemove: (index: number) => void;
};

export default function CartList({ cart, onRemove }: Props) {
  if (cart.length === 0) {
    return <p className="text-gray-500">Cart is empty</p>;
  }

  return (
    <ul className="space-y-3">
      {cart.map((item, index) => (
        <li
          key={index}
          className="flex justify-between items-center border p-3 rounded"
        >
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm">₹ {item.price}</p>
          </div>

          <button
            onClick={() => onRemove(index)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
