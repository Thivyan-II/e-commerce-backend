import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6 },
    address: {
      fullname: { type: String, default: "" },
      phone: { type: String, default: "" },
      street: { type: String, default: "" },
      postalCode: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
