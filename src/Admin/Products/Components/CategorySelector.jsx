import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faPlus } from "@fortawesome/free-solid-svg-icons";

const CategorySelector = ({
  activeCat,
  setActiveCat,
  setActiveCol,
  newProduct,
  setNewProduct,
  suggestedCategories,
  existCategory
}) => {
  const handleSelectCategory = (value) => {
    setNewProduct({ ...newProduct, category: value });
    setActiveCat(false);
  };

  return (
    <div className="">
      <label className="block text-sm font-medium mb-1">Category</label>
      <button
        className="w-full border border-gray-300 rounded-lg p-2 text-left flex items-center justify-between"
        onClick={() => {
          setActiveCat(!activeCat);
          setActiveCol(false);
        }}
      >
        {newProduct.category || (existCategory  ? existCategory : 'Select Category')}
        <FontAwesomeIcon icon={faAngleDown} />
      </button>
      {activeCat && (
        <div className="absolute bg-white border border-gray-300 rounded-lg mt-1 w-3/4 z-10">
          {suggestedCategories?.names?.map((category ,key) => (
            <p
              key={key}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelectCategory(category.categoryEn)}
            >
              {category.categoryEn}
            </p>
          ))}
         
        </div>
      )}
    </div>
  );
};

export default CategorySelector;
