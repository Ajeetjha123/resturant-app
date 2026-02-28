import { Router } from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import {
  createResturant,
  getRestaurant,
  getRestaurantOrder,
  getSingleRestaurant,
  searchRestaurant,
  updateRestaurant,
} from "../controllers/resturant.controller";
import { catchAsync } from "../utils/catchAsync";
import upload from "../middlewares/multer";

const router = Router();
router.post(
  "/",
  isAuthenticated,
  upload.single("imageFile"),
  catchAsync(createResturant)
);
router.get("/", isAuthenticated, catchAsync(getRestaurant));
router.put(
  "/",
  isAuthenticated,
  upload.single("imageFile"),
  catchAsync(updateRestaurant)
);
router.get("/order", isAuthenticated, catchAsync(getRestaurantOrder));
router.put(
  "/order/:orderId/status",
  isAuthenticated,
  catchAsync(getRestaurantOrder)
);
router.get(
  "/search/:SearchText",
  isAuthenticated,
  catchAsync(searchRestaurant)
);
router.get("/:id", isAuthenticated, catchAsync(getSingleRestaurant));
export default router;
