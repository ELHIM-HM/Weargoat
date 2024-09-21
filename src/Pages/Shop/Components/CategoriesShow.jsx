import React from "react";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import { useDispatch } from "react-redux";
import { setCategory } from "../../../Admin/api/productSlice";

const CategoriesShow = () => {
  const { scrollToSection } = useScrollToSection();
  const dispatch = useDispatch();

  const categories = [
    {
      category: "t-shirt",
      collections: "",
      page: "/shop",
      element: "shop-display",
      image:
        "https://images.pexels.com/photos/991509/pexels-photo-991509.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    },
    {
      category: "hoodie",
      collections: "",
      page: "/shop",
      element: "shop-display",
      image:
        "https://img.freepik.com/free-photo/handsome-smiling-hipster-man-posing-studio_158538-25624.jpg?ga=GA1.1.923357142.1721993635&semt=ais_hybrid",
    },
    {
      category: "cap",
      collections: "",
      page: "/shop",
      element: "shop-display",
      image:
        "https://images.pexels.com/photos/16059636/pexels-photo-16059636/free-photo-of-two-men-in-casual-outfits-posing-in-studio-against-blue-background.jpeg",
    },
    {
      category: "Custom Design",
      collections: "",
      page: "/",
      element: "custom",
      // image: "assets/custom-section/whiteT-shirtFront.png",
    },
  ];

  const handleCategoryClick = (category) => {
    if (category.category !== "Custom Design") {
      dispatch(setCategory(category.category));
    }
    scrollToSection(category.page, category.element);
  };

  return (
    <section className="px-4 py-8" aria-label="Product Categories">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories?.map((category, index) => (
          <div
            key={index}
            className="category-card bg-white shadow-lg hover:shadow-2xl rounded-lg overflow-hidden relative transition-all duration-300"
            aria-label={`Category: ${category.name}`}
          >
            <img
              src={category.image}
              alt={`Image of ${category.category}`}
              className="category-image w-full h-full object-cover transition-all duration-300"
              loading="lazy"
            />
            <div className="absolute bottom-4 left-0 w-full text-center">
              <button
                className="px-4 py-2 w-4/5 bg-white border border-white rounded-lg transition-all duration-300 md:hover:bg-transparent md:hover:text-white"
                aria-label={`View products in ${category.category}`}
                onClick={() => handleCategoryClick(category)}
              >
                <span className="text-xl font-semibold">
                  {category.category.toUpperCase()[0] +
                    category.category.substring(1)}
                  {category.category !== "Custom Design" ? "s" : ""}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoriesShow;