export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "White T-Shirt",
    price: 599,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    description: "Comfortable black cotton t-shirt.",
  },

  {
    id: "2",
    name: "Sneakers",
    price: 1499,
    category: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description: "Comfortable everyday sneakers.",
  },

  {
    id: "3",
    name: "Watch",
    price: 1999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
    description: "Stylish watch for everyday use.",
  },

  {
    id: "4",
    name: "Backpack",
    price: 999,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    description: "Simple and useful backpack.",
  },
];