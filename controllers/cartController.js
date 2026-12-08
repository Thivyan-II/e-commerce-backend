import Cart from "../models/cart.js";

const formatCartResponse = async (userId) => {
  const cart = await Cart.findOne({ userId }).populate("items.productId");
  if (!cart) return { items: [], totalAmount: 0 };

  const validItems = cart.items.filter((item) => item.productId !== null);
  const totalAmount = validItems.reduce((sum, item) => {
    const activePrice = item.productId.discountPrice || item.productId.price;
    return sum + activePrice * item.quantity;
  }, 0);

  return { items: validItems, totalAmount: Number(totalAmount.toFixed(2)) };
};

export const getCart = async (req, res, next) => {
  try {
    const data = await formatCartResponse(req.user._id);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ message: "productId is required" });
    }

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId,
    );

    if (itemIndex > -1) {
      const updatedQty = cart.items[itemIndex].quantity + Number(quantity);
      if (updatedQty <= 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = updatedQty;
      }
    } else if (Number(quantity) > 0) {
      cart.items.push({ productId, quantity: Number(quantity) });
    }

    await cart.save();
    const data = await formatCartResponse(req.user._id);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    if (cart) {
      cart.items = cart.items.filter(
        (item) => item.productId.toString() !== req.params.productId,
      );
      await cart.save();
    }
    const data = await formatCartResponse(req.user._id);
    res.json(data);
  } catch (error) {
    next(error);
  }
};
