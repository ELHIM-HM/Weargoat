import React, { useEffect } from "react";

const ImageUploadCollection = ({
  image,
  setImage,
  existImage,
  label = "Image",
  inputId = "Image",
}) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  let imageSrc = null;

  if (existImage) {
    imageSrc = URL.createObjectURL(image);
  } else {
    imageSrc = image;
  }


  return (
    <div className={`mb-4`}>
      <label className="block font-medium mb-2">{label}</label>
      <div
        className="relative w-full h-48 border border-gray-300 rounded flex items-center justify-center cursor-pointer"
        onClick={() => document.getElementById(inputId).click()}
      >
        {image ? (
          <img
            src={imageSrc}
            alt="Selected"
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="text-gray-500">Click to upload an image</span>
        )}
        <input
          type="file"
          id={inputId}
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
};
export default ImageUploadCollection;
