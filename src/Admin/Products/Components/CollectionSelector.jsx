import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faPlus } from "@fortawesome/free-solid-svg-icons";

const CollectionSelector = ({
  activeCol,
  setActiveCat,
  setActiveCol,
  newProduct,
  setNewProduct,
  suggestedCollections,
  existCollection,
}) => {
  const handleSelectCollection = (collection) => {
    setNewProduct({ ...newProduct, collections: collection });
    setActiveCol(false);
  };

  return (
    <div className="">
      <label className="block text-sm font-medium mb-1">Collection</label>
      <button
        className="w-full border border-gray-300 rounded-lg p-2 text-left flex items-center justify-between"
        onClick={() => {
          setActiveCol(!activeCol);
          setActiveCat(false);
        }}
      >
        {newProduct.collections ||
          (existCollection ? existCollection : "Select Collection")}
        <FontAwesomeIcon icon={faAngleDown} />
      </button>
      {activeCol && (
        <div className="absolute bg-white border border-gray-300 rounded-lg mt-1 w-3/4 z-10">
          {suggestedCollections?.names?.map((collection, key) => (
            <p
              key={key}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelectCollection(collection.collectionEn)}
            >
              {collection.collectionEn}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default CollectionSelector;
