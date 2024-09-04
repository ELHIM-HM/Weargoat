import React, { useState } from "react";
import { Link } from "react-router-dom";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faSearch } from "@fortawesome/free-solid-svg-icons";

const Cart = ({ product }) => {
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
    <div
      key={product.id}
      className="relative group overflow-hidden  md:shadow-sm md:hover:shadow-2xl pb-6 md:pb-0 md:hover:px-2 transition-all duration-[0.9s]"
    >
      <div
        className=" relative"
        aria-label={`View details for ${product.title}`}
      >
        {product.discount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-3 py-1 z-10">
            Discount
          </span>
        )}
        {product.sale && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-3 py-1 z-10">
            Sale
          </span>
        )}
        {product.new && (
          <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-3 py-1 z-10">
            New
          </span>
        )}
        <Link
          to={`/product/${product.id}`}
          className="block relative w-full aspect-square"
          state={{ product }}
        >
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
        </Link>
        <div className="absolute top-2 right-3 md:right-[-30px] p-1 md:opacity-0 md:group-hover:opacity-100 md:group-hover:right-3 transition-all duration-300">
          <button
            className="bg-white px-3 py-1 text-xl rounded-full"
            aria-label="Add to wishlist"
            // onClick={addToWishlist}
          >
            ♡
          </button>
        </div>
        <div className="absolute bottom-[-1px] md:bottom-0 w-full bg-opacity-75 md:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="button bg-white md:bg-black w-1/2 py-2 md:text-white text-center hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden"
            aria-label="Add to cart"
            // onClick={addToCart}
          >
            <span className="text hidden transition-opacity duration-300">
              Add to Cart
            </span>
            <FontAwesomeIcon
              icon={faShoppingCart}
              className="fontAwesome transition-opacity duration-300"
            />
          </button>
          <button
            className="button bg-white md:bg-black w-1/2 py-2 md:text-white text-center hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden"
            aria-label="Quick view"
          >
            <span className="text hidden transition-opacity duration-300">
              Quick View
            </span>
            <FontAwesomeIcon
              icon={faSearch}
              className="fontAwesome transition-opacity duration-300"
            />
          </button>
        </div>
      </div>
      <div className="mt-2 text-center">
        <Link
          to={`/product/${product.id}`}
          className="block"
          state={{ product }}
        >
          <div className="flex justify-center items-center mb-1 mt-6">
            {Array.from({ length: 5 }, (_, index) => (
              <svg
                key={index}
                className={`h-4 w-4 ${
                  index < Math.floor(product.rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927C9.316 2.21 10.684 2.21 10.951 2.927L12.882 8.158L18.573 8.897C19.337 8.994 19.638 10.018 19.111 10.529L14.997 14.294L16.181 19.91C16.313 20.637 15.451 21.137 14.807 20.767L10 18.347L5.193 20.767C4.549 21.137 3.687 20.637 3.819 19.91L5.003 14.294L0.889 10.529C0.362 10.018 0.663 8.994 1.427 8.897L7.118 8.158L9.049 2.927Z" />
              </svg>
            ))}
          </div>
          <h3 className="text-lg font-semibold">{product.title}</h3>
        </Link>
        <p className="text-gray-700 font-semibold">{product.price}DH</p>
        <div className="flex justify-center mt-2">
          {product.colors.map((color) => (
            <div
              key={color}
              className={`h-6 w-6 rounded-full bg-${color} mx-1 border-2 border-solid transition-all duration-300 hover:scale-105 hover:shadow-md cursor-pointer`}
              aria-label={`Color option: ${color}`}
              onClick={() => handleColorChange(product.id, color)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cart;
