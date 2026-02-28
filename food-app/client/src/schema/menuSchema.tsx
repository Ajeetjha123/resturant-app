import { number, object, string, z } from "zod";

export const menuSchema = object({
  name: string().nonempty({ message: "Name is required" }),
  description: string().nonempty({ message: "description is required" }),
  price: number().min(0, { message: "Price can not be negative" }),
  image: z
    .instanceof(File)
    .optional()
    .refine((file) => file?.size !== 0, { message: "Image file is required" }),
});

export type MenuFormSchema = z.infer<typeof menuSchema>;
