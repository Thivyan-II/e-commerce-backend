import mongoose, { model } from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    category: { type: String, required: true },
    images: [{ type: String }],
    rating: { type: Number, default: 4.5 },
    reviewsCount: { type: Number, default: 12 },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isSpecialOffer: { type: Boolean, default: false },
    stock: { type: Number, default: 25 },
  },
  { timestamps: true },
);

export default mongoose.model("Product", productSchema);
