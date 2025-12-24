export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image:string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Apple iPhone",
    price: 70000,
    category: "Mobile",
    image:"/iphone.jpg"

  },
  {
    id: 2,
    title: "Samsung Galaxy",
    price: 60000,
    category: "Mobile",
    image:"/galaxy.jpg"

  },
  {
    id: 3,
    title: "HP Laptop",
    price: 55000,
    category: "Laptop",
    image:"/laptop.jpg"


  },
  {
    id: 4,
    title: "Boat Headphones",
    price: 2000,
    category: "Accessories",
    image:"/headphone.jpg"
  },
    {
    id: 5,
    title: "Watch",
    price: 120000,
    category: "Accessories",
    image:"/rolex.jpg"
  },

    {
    id: 6,
    title: "Keyboard",
    price: 1500,
    category: "Accessories",
    image:"/keyboard.jpg"
  },
];
