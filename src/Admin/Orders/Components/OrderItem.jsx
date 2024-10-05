import React, { useState } from "react";
import { Download } from "lucide-react";

function OrderItem({ item }) {
  const [fullScreenImage, setFullScreenImage] = useState(null);

  const downloadImage = async (imageUrl, filename) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading image:", error);
    }
  };

  const formatDimension = (value) => value.toFixed(2);
  return (
    <div className=" mx-auto  sm:flex-row items-center py-1 my-0">
      {item.title === "Custom" ? (
        <div className="flex gap-16  flex-col mx-auto sm:flex-row items-center py-1 my-0">
          <div className="flex w-full">
            {/* Front Image Preview */}
            {item.capturedImages?.front && (
              <div className="bg-gray-200 p-2 rounded flex mx-2 items-center gap-2">
                <img
                  src={item.capturedImages.front.imageUrl}
                  alt="Front Design"
                  className="w-24 h-24 cursor-pointer"
                  onClick={() =>
                    setFullScreenImage(item.capturedImages.front.imageUrl)
                  }
                />
                <div className="w-fit min-w-max">
                  <p>
                    H: {formatDimension(item.capturedImages.front.cmHeight)} cm
                  </p>
                  <p>
                    W: {formatDimension(item.capturedImages.front.cmWidth)} cm
                  </p>
                  <button
                    className="flex justify-center mt-2"
                    onClick={() =>
                      downloadImage(
                        item.designs.front.imageUrl,
                        "front-design.png"
                      )
                    }
                  >
                    <Download size={24} />
                  </button>
                </div>
              </div>
            )}

            {/* Back Image Preview */}
            {item.capturedImages?.back && (
              <div className="bg-gray-200 p-2 rounded flex mx-2 items-center gap-2">
                <img
                  src={item.capturedImages.back.imageUrl}
                  alt="Back Design"
                  className="w-24 h-24 cursor-pointer"
                  onClick={() =>
                    setFullScreenImage(item.capturedImages.back.imageUrl)
                  }
                />

                <div className="w-full min-w-max">
                  <p>
                    H: {formatDimension(item.capturedImages.back.cmHeight)} cm
                  </p>
                  <p>
                    W: {formatDimension(item.capturedImages.back.cmWidth)} cm
                  </p>
                  <button
                    className="flex justify-center mt-2"
                    onClick={() =>
                      downloadImage(
                        item.designs.back.imageUrl,
                        "back-design.png"
                      )
                    }
                  >
                    <Download size={24} />
                  </button>
                </div>
              </div>
            )}

            {/* Right Sleeve Image Preview */}
            {item.capturedImages?.rightSleeve && (
              <div className="bg-gray-200 p-2 rounded flex mx-2 items-center gap-2">
                <img
                  src={item.capturedImages.rightSleeve.imageUrl}
                  alt="Right Sleeve Design"
                  className="w-24 h-14 cursor-pointer"
                  onClick={() =>
                    setFullScreenImage(item.capturedImages.rightSleeve.imageUrl)
                  }
                />
                <div className="w-full min-w-max">
                  <p>
                    H:{" "}
                    {formatDimension(item.capturedImages.rightSleeve.cmHeight)}{" "}
                    cm
                  </p>
                  <p>
                    W:{" "}
                    {formatDimension(item.capturedImages.rightSleeve.cmWidth)}{" "}
                    cm
                  </p>
                  <button
                    className="flex justify-center mt-2 gap-2"
                    onClick={() =>
                      downloadImage(
                        item.designs.rightSleeve.imageUrl,
                        "rightSleeve-design.png"
                      )
                    }
                  >
                    <Download size={24} /> Right
                  </button>
                </div>
              </div>
            )}

            {/* Left Sleeve Image Preview */}
            {item.capturedImages?.leftSleeve && (
              <div className="bg-gray-200 p-2 rounded flex mx-2 items-center gap-2">
                <img
                  src={item.capturedImages.leftSleeve.imageUrl}
                  alt="Left Sleeve Design"
                  className="w-24 h-14 cursor-pointer"
                  onClick={() =>
                    setFullScreenImage(item.capturedImages.leftSleeve.imageUrl)
                  }
                />
                <div className="w-full min-w-max">
                  <p>
                    H:{" "}
                    {formatDimension(item.capturedImages.leftSleeve.cmHeight)}{" "}
                    cm
                  </p>
                  <p>
                    W: {formatDimension(item.capturedImages.leftSleeve.cmWidth)}{" "}
                    cm
                  </p>
                  <button
                    className="flex justify-center mt-2 gap-2"
                    onClick={() =>
                      downloadImage(
                        item.designs.leftSleeve.imageUrl,
                        "leftSleeve-design.png"
                      )
                    }
                  >
                    <Download size={24} /> Left
                  </button>
                </div>
              </div>
            )}

            {/* Full-screen Image Popup */}
            {fullScreenImage && (
              <div className="fixed z-50 top-0 left-0 w-full h-full bg-black bg-opacity-80 flex justify-center items-center">
                <div className="relative">
                  <img
                    src={fullScreenImage}
                    alt="Full Screen Design max-w-full min-h-max"
                    className="object-contain"
                  />
                  <button
                    className="absolute top-4 right-4 text-black text-4xl bg-white rounded-full px-2 py-0 cursor-pointer"
                    onClick={() => setFullScreenImage(null)}
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="sm:flex flex-row justify-between gap-1 items-center w-full">
            <p>{item.size}</p>
            <p>{item.color}</p>
            <p>x{item.quantity}</p>
            <p>{item.totalPrice} DH</p>
          </div>
        </div>
      ) : (
        <div className="flex  flex-col mx-auto sm:flex-row items-center py-1 my-0">
          <img
            src={item[item.color]}
            alt={item.title}
            className="w-[70px] block h-[80px] object-cover object-center rounded mr-2"
          />
          <div className="sm:flex flex-row justify-between gap-2 items-center w-full">
            <p>{item.title}</p>
            <p>{item.size}</p>
            <p>{item.fit}</p>
            <p className={`py-0 sm:w-[30%] sm:mx-[20px]  sm:py-2 ${item.note ? '' : 'hidden'}`}>
              "{item.note}"
            </p>

            <p>{item.color}</p>
            <p>x{item.quantity}</p>
            <p>{item.price} DH</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderItem;
