import React from "react";
import { useDeleteProductMutation } from "../../api/productsApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

const ConfirmationModal = ({ isOpen, productToDelete, onClose }) => {
  const [deleteProduct, { isLoading }] = useDeleteProductMutation();



  const onConfirm = async () => {
    try {
      await deleteProduct(productToDelete._id).unwrap();
    } catch (err) {
      console.error(err.message);
    }

    onClose();
  };

  if (!isOpen) return null;
  if (isLoading) return <Spinner />;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-4 rounded shadow-md text-center">
        <h2 className="text-lg font-semibold mb-4">Confirm Deletion</h2>
        <p className="mb-4">
          Are you sure you want to delete{" "}
          <span className="text-red-500">{productToDelete.title}</span> product
          ?
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Yes, Delete
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
