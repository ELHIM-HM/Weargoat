import React, { useState } from "react";
import { Link } from "react-router-dom";


const ProductImg = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState({});
  // handle the functions of cart and wishlist

  // Handler to update selected color
  const handleColorChange = (productId, color) => {
    setSelectedColor((prevState) => ({
      ...prevState,
      [productId]: color,
    }));
  };
  return (
  
      <Link
        to={`/product/${product.id}`}
        className="cursor-pointer"
        onClick={() => console.log("clicked")}
        state={{ product }}
      >
        <div>
          <img
            src={
              selectedColor[product.id] === "white"
                ? product.WhiteImages.frontWhiteImg
                : product.BlackImages.frontBlackImg
            }
            alt={`Front view of ${product.title}`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[0.9s]"
          />
          <img
            src={
              selectedColor[product.id] === "white"
                ? product.WhiteImages.backWhiteImg
                : product.BlackImages.backBlackImg
            }
            alt={`Back view of ${product.title}`}
            className="md:absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-[0.9s] md:hover:opacity-100"
          />
        </div>
       
      </Link>

  );
};

export default ProductImg;
