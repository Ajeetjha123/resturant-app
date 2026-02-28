import { Router } from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated";
import { catchAsync } from "../utils/catchAsync";
import { addMenu, editMenu } from "../controllers/menu.controller";
import upload from "../middlewares/multer";

const router = Router();

router.post("/", isAuthenticated, upload.single("image"), catchAsync(addMenu));
router.put(
  "/:id",
  isAuthenticated,
  upload.single("image"),
  catchAsync(editMenu)
);

export default router;
