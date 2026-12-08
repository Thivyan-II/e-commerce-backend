import "dotenv/config";

import connectDB from "../config/db.js";
import Product from "../models/product.js";

const sampleProducts = [
  {
    title: "Sony WH-1000XM5 Wireless Headphones",
    description:
      "Industry-leading noise cancellation with 30-hour battery life and crystal-clear hands-free calling.",
    price: 349.99,
    discountPrice: 299.99,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800",
    ],
    rating: 4.8,
    isFeatured: true,
    isTrending: true,
    isSpecialOffer: true,
  },
  {
    title: "Minimalist Leather Chrono Watch",
    description:
      "Sapphire crystal glass, Japanese quartz movement, and genuine Italian calfskin strap.",
    price: 189.0,
    discountPrice: 149.0,
    category: "Fashion",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    ],
    rating: 4.7,
    isFeatured: true,
    isTrending: false,
    isSpecialOffer: true,
  },
  {
    title: "AirRunner Pro Mesh Sneakers",
    description:
      "Ultra-lightweight breathable knit upper with responsive foam cushioning for all-day comfort.",
    price: 129.99,
    category: "Footwear",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"],
    rating: 4.6,
    isFeatured: true,
    isTrending: true,
  },
  {
    title: "Nordic Ceramic Pour-Over Coffee Set",
    description:
      "Handcrafted matte stoneware dripper and carafe engineered for balanced extraction.",
    price: 64.0,
    discountPrice: 52.0,
    category: "Home",
    images: [
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800",
    ],
    rating: 4.9,
    isFeatured: false,
    isTrending: true,
    isSpecialOffer: true,
  },
  {
    title: "Mechanical 75% Wireless Keyboard",
    description:
      "Hot-swappable tactile switches, aluminum frame, and multi-device Bluetooth 5.1 connectivity.",
    price: 159.0,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800",
    ],
    rating: 4.8,
    isFeatured: true,
    isTrending: true,
  },
  {
    title: "Structured Canvas Everyday Tote",
    description:
      "Water-resistant waxed cotton canvas with padded 16-inch laptop sleeve and brass hardware.",
    price: 85.0,
    category: "Fashion",
    images: ["https://images.unsplash.com/photo-1544816155-12df9643f363?w=800"],
    rating: 4.5,
    isFeatured: false,
    isTrending: true,
  },
];

const seedDatabase = async () => {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(sampleProducts);
  console.log("Seeded 6 products successfully");
  process.exit();
};

seedDatabase();
