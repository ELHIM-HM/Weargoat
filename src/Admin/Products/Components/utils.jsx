import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import ImageUploadCollection from "./ImageUploadCollection";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "../../api/categorysApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";
import {
  useCreateCollectionMutation,
  useUpdateCollectionMutation,
} from "../../api/collectionsApiSlice";

// Validation Error Component
export function ValidationError({ message }) {
  return <p className="text-red-500 text-sm mt-1">{message}</p>;
}

export function CategoryOrCollectionModal({
  isOpen,
  onClose,
  view,
  modelGoal,
  itemToEdit = null,
}) {
  const [errors, setErrors] = React.useState({});
  const [serverError, setServerError] = useState(null);
  const [addedData, setAddedData] = useState({
    nameAr: "",
    nameEn: "",
    nameFr: "",
    status: "",
    image: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddedData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [createCategory, { isLoading: isLoadingCat }] =
    useCreateCategoryMutation();
  const [createCollection, { isLoading: isLoadingCol }] =
    useCreateCollectionMutation();

  const [updateCategory, { isLoading: isLoadingCatUpdate }] =
    useUpdateCollectionMutation();
  const [updateCollection, { isLoading: isLoadingColUpdate }] =
    useUpdateCategoryMutation();

  const handleSubmit = async () => {
    if (modelGoal === "add") {
      const newErrors = {};
      if (!addedData.image) newErrors.image = "Image is required.";
      if (!addedData.nameAr) newErrors.nameAr = "Arabic Title is required.";
      if (!addedData.nameEn) newErrors.nameEn = "English Title is required.";
      if (!addedData.nameFr) newErrors.nameFr = "French Title is required.";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);

        return;
      }

      const formData = new FormData();
      formData.append("image", addedData.image);

      if (view === "categorys") {
        formData.append("categoryEn", addedData.nameEn);
        formData.append("categoryAr", addedData.nameAr);
        formData.append("categoryFr", addedData.nameFr);
      } else if (view === "collections") {
        formData.append("collectionEn", addedData.nameEn);
        formData.append("collectionAr", addedData.nameAr);
        formData.append("collectionFr", addedData.nameFr);
      }

      if (addedData.status) {
        const slectedStatus = addedData.status === "active" ? true : false;
        formData.append("status", slectedStatus);
      }

      try {
        if (view === "categorys") {
          await createCategory(formData).unwrap();
        } else if (view === "collections") {
          await createCollection(formData).unwrap();
        }

        setAddedData({
          nameAr: "",
          nameEn: "",
          nameFr: "",
          status: "",
          image: "",
        });
        setServerError(null);
        onClose();
      } catch (err) {
        console.error("error on creating :", err);
        if (!err?.data?.message)
          setServerError("Server error , try again later");
        else setServerError(err?.data?.message);
      }
    } else if (modelGoal === "update") {
      const formData = new FormData();
      if (addedData.image) formData.append("image", addedData.image);
      if (addedData.status) {
        const slectedStatus = addedData.status === "active" ? true : false;
        formData.append("status", slectedStatus);
      }

      try {
        if (view === "collections") {
          await updateCategory({ id: itemToEdit._id, formData }).unwrap();
        } else if (view === "categorys") {
          await updateCollection({ id: itemToEdit._id, formData }).unwrap();
        }

        setAddedData({
          nameAr: "",
          nameEn: "",
          nameFr: "",
          status: "",
          image: "",
        });
        setServerError(null);
        onClose();
      } catch (err) {
        console.error("error on creating :", err);
        if (!err?.data?.message)
          setServerError("Server error , try again later");
        else setServerError(err?.data?.message);
      }
    }
  };

  const onCancel = () => {
    setAddedData({
      nameAr: "",
      nameEn: "",
      nameFr: "",
      status: "",
      image: "",
    });

    setErrors({});
    setServerError(null);
    onClose();
  };

  return isOpen ? (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 overflow-auto">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md mx-auto my-12">
        {(isLoadingCat ||
          isLoadingCol ||
          isLoadingCatUpdate ||
          isLoadingColUpdate) && <Spinner mt={14} />}
        {serverError && <p className="text-lg text-red-500">{serverError}</p>}
        <div>
          <h2 className="text-lg font-medium mb-4">
            {modelGoal === "update" ? "Update" : "New"}
          </h2>

          {/* Title in Arabic */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Title (AR)</label>
            <input
              type="text"
              name="nameAr"
              value={
                addedData.nameAr ||
                (itemToEdit
                  ? view === "collections"
                    ? itemToEdit?.collectionAr
                    : itemToEdit?.categoryAr
                  : "")
              }
              onChange={modelGoal === "add" ? handleInputChange : () => {}}
              className={`w-full p-2 border ${
                modelGoal === "update" && "cursor-not-allowed"
              } rounded ${errors.nameAr ? "border-red-500" : ""}`}
            />
            {errors.nameAr && <ValidationError message={errors.nameAr} />}
          </div>
          {/* Title in english */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Title (EN)</label>
            <input
              type="text"
              name="nameEn"
              value={
                addedData.nameEn ||
                (itemToEdit
                  ? view === "collections"
                    ? itemToEdit?.collectionEn
                    : itemToEdit?.categoryEn
                  : "")
              }
              onChange={modelGoal === "add" ? handleInputChange : () => {}}
              className={`w-full p-2 border ${
                modelGoal === "update" && "cursor-not-allowed"
              } rounded ${errors.nameEn ? "border-red-500" : ""}`}
            />
            {errors.nameEn && <ValidationError message={errors.nameEn} />}
          </div>
          {/* Title in french */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Title (FR)</label>
            <input
              type="text"
              name="nameFr"
              value={
                addedData.nameFr ||
                (itemToEdit
                  ? view === "collections"
                    ? itemToEdit?.collectionFr
                    : itemToEdit?.categoryFr
                  : "")
              }
              onChange={modelGoal === "add" ? handleInputChange : () => {}}
              className={`w-full p-2 border ${
                modelGoal === "update" && "cursor-not-allowed"
              } rounded ${errors.nameFr ? "border-red-500" : ""}`}
            />
            {errors.nameFr && <ValidationError message={errors.nameFr} />}
                      
          </div>
          <ImageUploadCollection
            image={
              addedData.image
                ? addedData.image
                : modelGoal === "update"
                ? itemToEdit.image
                : ""
            }
            setImage={(image) =>
              setAddedData((prev) => ({ ...prev, image: image }))
            }
            existImage={addedData.image}
          />
          {errors.image && <ValidationError message={errors.image} />}
          <div className="mb-4">
            <label className="block font-medium mb-2">Status</label>
            <select
              name="status"
              value={addedData.status}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            >
              {itemToEdit && itemToEdit.status === false ? (
                <>
                  <option value="inactive">Inactive</option>
                  <option value="active">Active</option>{" "}
                </>
              ) : (
                <>
                  {" "}
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </>
              )}
            </select>
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
            >
              {modelGoal === "update" ? "Update" : "Create"}
            </button>
            <button
              onClick={onCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;
}

export function DataTableRow({ item, onEdit, view }) {
  //
  return (
    <tr key={item._id} className="border-t">
      <td className="px-4 py-2">
        <img
          src={item.image}
          alt={item.name}
          className="w-14 h-16 object-cover rounded"
        />
      </td>
      <td className="px-4 sm:px-0 py-2">
        {view === "categorys" ? item.categoryEn : item.collectionEn}
      </td>
      <td className="px-4 sm:px-0 py-2">{item.totalProducts}</td>
      <td className="px-0 py-2">
        {item.status ? (
          <span className="text-green-500">Active</span>
        ) : (
          <span className="text-red-500">Inactive</span>
        )}
      </td>
      <td className="px-4 py-2">
        <FontAwesomeIcon
          icon={faPenToSquare}
          className="text-green-700 cursor-pointer mr-3"
          onClick={() => onEdit(item)}
        />
      </td>
    </tr>
  );
}

export function CollectionTable({ view, categories, collections, onEdit }) {
  const items =
    view === "categorys" ? categories?.categorys : collections?.collections;

  return (
    <table className="leading-normal overflow-auto max-w-full block ">
      <thead>
        <tr>
          <th className="px-3 py-1 w-1/5 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Image
          </th>
          <th className="px-3 py-1 w-1/5 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Title
          </th>
          <th className="px-0 py-1 w-1/5 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Number of Products
          </th>
          <th className="px-3 py-1 w-1/5 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Status
          </th>
          <th className="px-3 py-1 w-1/5 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {items?.length === 0 ? (
          <tr className="opacity-40 font-bold text-xl mx-auto">
            <td colSpan={6} className="py-9 text-center">
              No {view} available, add a new {view}
            </td>
          </tr>
        ) : (
          items?.map((item) => (
            <DataTableRow
              key={item._id}
              item={item}
              onEdit={onEdit}
              view={view}
            />
          ))
        )}
      </tbody>
    </table>
  );
}
