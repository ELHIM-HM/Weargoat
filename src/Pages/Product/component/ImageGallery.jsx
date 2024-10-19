import React, { useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import addCloudinaryTransformation from "../../../utils/transformImageUrl";

const ImageGallery = ({ images }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleNextImage = () => {
    setSelectedImageIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrevImage = () => {
    setSelectedImageIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  return (
    <div className="xs:grid xs:w-full w-2/3 flex gap-4 items-start md:grid-cols-4 lg:col-span-4">
      <div className="flex flex-col gap-2 xs:flex-row xs:gap-1 md:flex-col lg:gap-4 xl:items-center">
        {images?.map((image, index) => (
          <div
            key={index}
            className="w-1/3 md:h-[80%] md:w-[80%]  lg:w-[74%] lg:h-[74%] xl:w-[78%] xl:h-[78%]"
          >
            <LazyLoadImage
              className="w-28 h-36 cursor-pointer xs:w-full  object-cover xs:h-full rounded-xl"
              src={addCloudinaryTransformation(image, "q_auto,f_auto")}
              alt={`Gallery image ${index + 1}`}
              width="auto"
              height="auto"
              onClick={() => setSelectedImageIndex(index)}
              role="button"
              aria-label={`Select image ${index + 1}`}
              style={{
                filter: "blur(50px)",
                backgroundColor: "#B3B3B3", // Add a light background color or a close match to avoid white
                transition: "filter 0.5s ease-out, opacity 0.5s ease-in",
              }}
              onLoad={(e) => {
                e.target.style.filter = "none"; // Remove blur when image is fully loaded
                e.target.style.opacity = 1; // Ensure smooth opacity transition
              }}
              placeholderSrc={addCloudinaryTransformation(
                image,
                "q_1,w_20,e_blur:200"
              )}
              effect="opacity"
            />
          </div>
        ))}
      </div>

      <div className="flex-1 flex items-center justify-start xs:row-start-1 md:col-start-2 md:col-span-3">
        <div className="relative group md:grid-cols-2">
          <div>
            <LazyLoadImage
              className=" object-cover xs:h-70%  rounded-xl"
              src={addCloudinaryTransformation(
                images[selectedImageIndex],
                "q_auto,f_auto"
              )}
              alt={`Selected image ${selectedImageIndex + 1}`}
              role="img"
              width="auto"
              height="auto"
              style={{
                filter: "blur(50px)",
                backgroundColor: "#B3B3B3", // Add a light background color or a close match to avoid white
                transition: "filter 0.5s ease-out, opacity 0.5s ease-in",
              }}
              onLoad={(e) => {
                e.target.style.filter = "none"; // Remove blur when image is fully loaded
                e.target.style.opacity = 1; // Ensure smooth opacity transition
              }}
              placeholderSrc={addCloudinaryTransformation(
                images[selectedImageIndex],
                "q_1,w_20,e_blur:200"
              )}
              effect="opacity"
            />
          </div>

          <button
            onClick={handlePrevImage}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 cursor-pointer p-2 z-10 transition-opacity duration-500 opacity-0 group-hover:opacity-100 xs:group xs:opacity-100 md:group md:opacity-0"
            aria-label="Previous image"
          >
            <div
              className="swiper-button-prev bg-white bg-opacity-60 transition-all duration-300 hover:bg-opacity-100 rounded-full p-2"
              tabIndex="0"
              role="button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#262626"
                viewBox="0 0 320 512"
                className="w-5 h-5"
              >
                <path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256l137.9-137.9c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"></path>
              </svg>
            </div>
          </button>

          <button
            onClick={handleNextImage}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer p-2 z-10 transition-opacity duration-500 opacity-0 group-hover:opacity-100 xs:group xs:opacity-100 md:group md:opacity-0"
            aria-label="Next image"
          >
            <div
              className="swiper-button-next bg-white bg-opacity-60 transition-all duration-300 hover:bg-opacity-100 rounded-full p-2"
              tabIndex="0"
              role="button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#262626"
                viewBox="0 0 320 512"
                className="w-5 h-5"
              >
                <path d="M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"></path>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
