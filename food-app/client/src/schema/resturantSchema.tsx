import { array, number, object, string, z } from "zod";

export const resturantSchema = object({
  resturantName: string().nonempty({
    message: "Resturant name is required",
  }),
  city: string().nonempty({
    message: "City is required",
  }),
  country: string().nonempty({
    message: "Country is required",
  }),
  deliveryTime: number().min(0, {
    message: "Delivery time can not be negative",
  }),
  cuisines: array(string()),
  imageFile: z
    .instanceof(File)
    .optional()
    .refine((file) => file?.size !== 0, { message: "Image file is required" }),
});

export type ResturantFormSchema = z.infer<typeof resturantSchema>;
