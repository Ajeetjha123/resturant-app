import { Router } from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import {
  createCheckoutSeason,
  getOrder,
} from "../controllers/order.controller";
import { catchAsync } from "../utils/catchAsync";

const router = Router();
router.get("/", isAuthenticated, catchAsync(getOrder));
router.post(
  "/checkout/create-checkout-session",
  isAuthenticated,
  catchAsync(createCheckoutSeason)
);
//router.route("/webhook").post(express.raw({type: 'application/json'}), stripeWebhook);
