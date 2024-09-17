import React from "react";

const TypeSelector = ({ newProduct, setNewProduct, newErrors, itemToEdit }) => {
  const handleTypeChange = (e) => {
    setNewProduct({ ...newProduct, type: e.target.value });
  };
  const handleSaleValue = (e) => {
    setNewProduct({
      ...newProduct,
      saleValue: e.target.value,
      type: itemToEdit ? itemToEdit.type : newProduct.type,
      saleDay: itemToEdit ? itemToEdit.day : newProduct.saleDay,
    });
  };
  const handleSaleDay = (e) => {
    setNewProduct({
      ...newProduct,
      saleDay: e.target.value,
      saleValue: itemToEdit ? itemToEdit.sale?.value : newProduct.saleValue,
      type: itemToEdit ? itemToEdit.type : newProduct.type,
    });
  };
  const handleDiscountValue = (e) => {
    setNewProduct({
      ...newProduct,
      discountValue: e.target.value,
      type: itemToEdit ? itemToEdit.type : newProduct.type,
    });
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">Type</label>
      <select
        className="w-full border border-gray-300 rounded-lg p-2"
        value={newProduct.type || (itemToEdit ? itemToEdit.type : "")}
        name="type"
        onChange={handleTypeChange}
      >
        <option value="new">New</option>
        <option value="sale">Sale</option>
        <option value="discount">Discount</option>
        <option value="trend">Trend</option>
        <option value="null">None</option>
      </select>

      {(newProduct.type || (itemToEdit ? itemToEdit.type : "")) ===
        "discount" && (
        <div className="mt-2">
          <label className="block text-sm font-medium mb-1">
            Discount Value
          </label>
          <input
            type="number"
            className={`w-full border rounded-lg p-2 ${
              newErrors.discountValue ? "border-red-500" : "border-gray-300"
            } outline-none`}
            value={
              newProduct.discountValue ||
              (itemToEdit ? itemToEdit?.discount?.value : "")
            }
            name="discountValue"
            onChange={handleDiscountValue}
            placeholder="Enter value"
          />
          {newErrors.discountValue && (
            <p className="text-red-500 text-sm mt-1">
              {newErrors.discountValue}
            </p>
          )}
        </div>
      )}
      {(newProduct.type || (itemToEdit ? itemToEdit.type : "")) === "sale" && (
        <div className="mt-2">
          <label className="block text-sm font-medium mb-1">Sale Value</label>
          <input
            type="number"
            className={`w-full border rounded-lg p-2 ${
              newErrors.saleValue ? "border-red-500" : "border-gray-300"
            } outline-none`}
            value={
              newProduct.saleValue ||
              (itemToEdit ? itemToEdit?.sale?.value : "")
            }
            name="saleValue"
            onChange={handleSaleValue}
            placeholder="Enter value"
          />
          {newErrors.saleValue && (
            <p className="text-red-500 text-sm mt-1">{newErrors.saleValue}</p>
          )}
          <label className="block text-sm font-medium mb-1">
            Sale Houres Limit
          </label>
          <input
            type="number"
            className={`w-full border rounded-lg p-2 ${
              newErrors.saleDay ? "border-red-500" : "border-gray-300"
            } outline-none`}
            value={
              newProduct.saleDay || (itemToEdit ? itemToEdit?.sale?.day : "")
            }
            name="saleDay"
            onChange={handleSaleDay}
            placeholder="Enter value"
          />
          {newErrors.saleDay && (
            <p className="text-red-500 text-sm mt-1">{newErrors.saleDay}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default TypeSelector;
