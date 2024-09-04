import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRemove } from "@fortawesome/free-solid-svg-icons";

import CategorySelector from "./CategorySelector";
import CollectionSelector from "./CollectionSelector";
import TypeSelector from "./TypeSelector";
import ImageUploadCollection from "./ImageUploadCollection";
import { useGetAllCollectionsNamesQuery } from "../../api/collectionsApiSlice";
import { useGetAllCategorysNamesQuery } from "../../api/categorysApiSlice";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../../api/productsApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

const ProductModal = ({ isOpen, onClose, modelGoal, itemToEdit }) => {
  const [errors, setErrors] = useState({});
  const [activeCat, setActiveCat] = useState(false);
  const [activeCol, setActiveCol] = useState(false);
  const [addedData, setAddedData] = useState({});
  const [serverError, setServerError] = useState(null);

  const { data: suggestedCategories } = useGetAllCategorysNamesQuery();
  const { data: suggestedCollections } = useGetAllCollectionsNamesQuery();
  const [createProduct, { isLoading: isLoadingCreateProduct }] =
    useCreateProductMutation();
  const [updateProduct, { isLoading: isLoadingUpdate }] =
    useUpdateProductMutation();

  

  const validateFields = () => {
    const newErrors = {};

    if (!addedData.title) newErrors.title = "Title is required.";
    if (addedData.price <= 0) newErrors.price = "Price must be greater than 0.";
    if (!addedData.price) newErrors.price = "Price is required";
    if (!addedData.description) newErrors.description = "Summary is required.";
    if (
      !addedData.whiteFront ||
      !addedData.whiteBack ||
      !addedData.blackFront ||
      !addedData.blackBack
    )
      newErrors.images = "All product images are required.";
    if (!addedData.collections)
      newErrors.collection = "Collection is required.";
    if (!addedData.category) newErrors.category = "Category is required.";
    if (addedData.type === "discount" && !addedData.discountValue)
      newErrors.discountValue = "discount value is requerd";
    if (addedData.type === "sale" && !addedData.saleValue)
      newErrors.saleValue = "sale value is requerd";

    setErrors(newErrors);

    // Returns true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setErrors({});
    setAddedData({});
    setActiveCat(false);
    setActiveCol(false);
    setServerError(null);
    onClose();
  };


  const handleSave = async () => {
    if (modelGoal === "add") {
      if (validateFields()) {
        const formData = new FormData();

        for (const key in addedData) {
          formData.append(key, addedData[key]);
        }
        try {
          await createProduct(formData).unwrap();
        } catch (err) {
          console.error("error on creating :", err);
          if (!err?.data?.message)
            setServerError("Server error , try again later");
          else setServerError(err?.data?.message);
        }

        reset();
      }
    } else if (modelGoal === "update") {
      const formData = new FormData();

      for (const key in addedData) {
        formData.append(key, addedData[key]);
      }

      try {
        await updateProduct({ id: itemToEdit._id, formData }).unwrap();
      } catch (err) {
        console.error("error on creating :", err);
        if (!err?.data?.message)
          setServerError("Server error , try again later");
        else setServerError(err?.data?.message);
      }
      reset();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50  ${
        isOpen ? "block" : "hidden"
      }`}
    >
      {isLoadingCreateProduct || isLoadingUpdate ? (
        <Spinner />
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-lg mx-auto relative overflow-auto max-h-[90vh]  w-full max-w-[80%]">
          {serverError && <p className="text-lg text-red-500">{serverError}</p>}
          <button
            className="absolute top-4 right-4 text-gray-600"
            onClick={reset}
          >
            <FontAwesomeIcon icon={faRemove} />
          </button>
          <h2 className="text-2xl font-semibold mb-4">
            {modelGoal === "update" ? "Edit Product" : "Add New Product"}
          </h2>

          {/* Images Section */}
          <div className="grid grid-cols-4 gap-4">
            <ImageUploadCollection
              image={
                addedData.whiteFront
                  ? addedData.whiteFront
                  : modelGoal === "update"
                  ? itemToEdit?.images.white.front
                  : ""
              }
              setImage={(image) =>
                setAddedData((prev) => ({ ...prev, whiteFront: image }))
              }
              existImage={addedData.whiteFront}
              label="White front"
              inputId="whiteFront"
            />
            <ImageUploadCollection
              image={
                addedData.whiteBack
                  ? addedData.whiteBack
                  : modelGoal === "update"
                  ? itemToEdit?.images.white.back
                  : ""
              }
              setImage={(image) =>
                setAddedData((prev) => ({ ...prev, whiteBack: image }))
              }
              existImage={addedData.whiteBack}
              label="White back"
              inputId="whiteBack"
            />
            <ImageUploadCollection
              image={
                addedData.blackFront
                  ? addedData.blackFront
                  : modelGoal === "update"
                  ? itemToEdit?.images.black.front
                  : ""
              }
              setImage={(image) =>
                setAddedData((prev) => ({ ...prev, blackFront: image }))
              }
              existImage={addedData.blackFront}
              label="Black front"
              inputId="blackFront"
            />
            <ImageUploadCollection
              image={
                addedData.blackBack
                  ? addedData.blackBack
                  : modelGoal === "update"
                  ? itemToEdit?.images.black.back
                  : ""
              }
              setImage={(image) =>
                setAddedData((prev) => ({ ...prev, blackBack: image }))
              }
              existImage={addedData.blackBack}
              label="Black back"
              inputId="blackBack"
            />
          </div>
          {errors.images && (
            <p className="text-red-500 text-sm mt-1">{errors.images}</p>
          )}

          {/* Other Form Fields */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={addedData.title || (itemToEdit ? itemToEdit.title : "")}
              onChange={handleInputChange}
              required
              className={`w-full border ${
                errors.title ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2`}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          <div className="mb-4">
            <label className={`block text-sm font-medium mb-1 `}>Price</label>
            <input
              type="number"
              name="price"
              value={addedData.price || (itemToEdit ? itemToEdit.price : "")}
              onChange={handleInputChange}
              className={`w-full border ${
                errors.price ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2`}
              required
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">{errors.price}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Summary</label>
            <textarea
              name="description"
              value={
                addedData.description ||
                (itemToEdit ? itemToEdit.description : "")
              }
              onChange={handleInputChange}
              required
              className={`w-full border ${
                errors.description ? "border-red-500" : "border-gray-300"
              } rounded-lg p-2`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description}</p>
            )}
          </div>

          {/* Category Section */}
          <div className="mb-4 relative">
            <CategorySelector
              activeCat={activeCat}
              setActiveCol={setActiveCol}
              setActiveCat={setActiveCat}
              newProduct={addedData}
              setNewProduct={setAddedData}
              suggestedCategories={suggestedCategories}
              existCategory={itemToEdit ? itemToEdit.category : ""}
            />
            {errors.category && (
              <p className="text-red-500 text-sm mt-1">{errors.category}</p>
            )}
          </div>

          {/* Collection Section */}
          <div className="mb-4 relative">
            <CollectionSelector
              activeCol={activeCol}
              setActiveCat={setActiveCat}
              setActiveCol={setActiveCol}
              newProduct={addedData}
              setNewProduct={setAddedData}
              suggestedCollections={suggestedCollections}
              existCollection={itemToEdit ? itemToEdit.collections : ""}
            />
            {errors.collection && (
              <p className="text-red-500 text-sm mt-1">{errors.collection}</p>
            )}
          </div>
          {/* Type Selector */}
          <TypeSelector
            newProduct={addedData}
            setNewProduct={setAddedData}
            newErrors={errors}
            handleInputChange={handleInputChange}
            itemToEdit={itemToEdit}
          />

          <button
            onClick={handleSave}
            className="w-full bg-blue-500 text-white p-2 rounded-lg font-semibold"
          >
            {modelGoal === "update" ? "Update" : "Save"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductModal;
