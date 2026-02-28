import { Request, Response } from "express";
import Restaurant from "../models/resturant.model";
import Order from "../models/order.model";
import Stripe from "stripe";
import { Types } from "mongoose";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
type CheckoutSeasonRequest = {
  cartItems: {
    menuId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
  }[];
  deliveryDetails: {
    name: string;
    email: string;
    address: string;
    city: string;
  };
  restaurantId: string;
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({ user: req.id })
      .populate("user")
      .populate("restaurant");
    return res.status(200).json({ success: true, orders });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

export const createCheckoutSeason = async (req: Request, res: Response) => {
  try {
    const checkoutSeasonRequest = req.body;
    const restaurant = await Restaurant.findById(
      checkoutSeasonRequest.restaurantId
    ).populate("menus");
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }
    const order = new Order({
      restaurant: restaurant._id,
      user: req.id,
      deliveryDetails: checkoutSeasonRequest.deliveryDetails,
      cartItems: checkoutSeasonRequest.cartItems,
      status: "pending",
    });

    //lime items
    const menuItems = restaurant.menus;
    const lineItems = createLineItems(checkoutSeasonRequest, menuItems);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      shipping_address_collection: {
        allowed_countries: ["GB", "US", "CA"],
      },
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/order/status`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
      metadata: {
        orderId: (order._id as Types.ObjectId).toString(),
        Images: JSON.stringify(menuItems.map((item: any) => item.image)),
      },
    });
    if (!session.url) {
      return res.status(500).json({ message: "Internal server error" });
    }
    await order.save();
    return res.status(200).json({ success: true, session });
  } catch (error) {
    console.log(error);
    return res
      .status(400)
      .json({ success: false, message: "Session not created" });
  }
};
export const createLineItems = (
  checkoutSessionRequest: CheckoutSeasonRequest,
  menuItems: any
) => {
  const lineItems = checkoutSessionRequest.cartItems.map((cartItem) => {
    const menuItem = menuItems.find(
      (item: any) => item._id.toString() === cartItem.menuId
    );
    if (!menuItem) throw new Error(`Menu item id not found`);
    return {
      price_data: {
        currency: "inr",
        product_data: {
          name: menuItem.name,
          Image: [menuItem.image],
        },
        unit_amount: menuItem.price * 100,
      },
      qunatity: cartItem.quantity,
    };
  });
  //1.create line items

  //2.return line items
  return lineItems;
};
