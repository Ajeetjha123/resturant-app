import cloudinary from "./cloudinary";

const uploadImageOnCloudinary = async (
  file: Express.Multer.File
): Promise<string> => {
  try {
    // Validate input file
    if (!file || !file.buffer || !file.mimetype) {
      throw new Error("Invalid file provided");
    }
    const base64Image = Buffer.from(file.buffer).toString("base64");
    const dataURI = `data:${file.mimetype};base64,${base64Image}`;
    const uploadResponse = await cloudinary.uploader.upload(dataURI);
    return uploadResponse.secure_url;
  } catch (error) {
    console.error("Error in uploadImageOnCloudinary:", error);
    throw error; // Re-throw for controller to handle
  }
};

export default uploadImageOnCloudinary;
