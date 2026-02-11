import axios from "axios";

const cloudName = import.meta.env.VITE_CLOUDINARY_NAME;
const presetName = import.meta.env.VITE_CLOUDINARY_PRESET_NAME;

const uploadImageToCloudinary = async (imageFile) => {
  const formData = new FormData();
  formData.append("file", imageFile);
  formData.append("upload_preset", presetName); // Use your unsigned upload preset name

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, // Replace YOUR_CLOUD_NAME with your actual Cloudinary cloud name
      formData
    );
    return response.data.secure_url;
  } catch (error) {
    console.error("Error uploading image:", error);
    return null;
  }
};

export default uploadImageToCloudinary;
