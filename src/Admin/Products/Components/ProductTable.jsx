import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faPenToSquare,
  faArrowDown,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import Highlighter from "react-highlight-words";

const ProductTable = ({
  products,
  onEdit,
  setProductToDelete,
  setIsConfirmModelOpen,
  searchQuery,
}) => {
  // const [sales, setSales] = useState(false);
  // const [date, setDate] = useState(true);

  // const handleSalesClick = () => {
  //   setSales((prev) => !prev);
  //   setProductsFilter((prev) => ({
  //     ...prev,
  //     productsSearch: {
  //       ...prev.productsSearch,
  //       sortType: "sales",
  //       sortValue: !sales ? "desc" : "asc",
  //     },
  //   }));
  // };
  // const handleDateClick = () => {
  //   setDate((prev) => !prev);
  //   setProductsFilter((prev) => ({
  //     ...prev,
  //     productsSearch: {
  //       ...prev.productsSearch,
  //       sortType: "createdAt",
  //       sortValue: !date ? "desc" : "asc",
  //     },
  //   }));
  // };

  return (
    <table className="leading-normal overflow-auto w-full block">
      <thead>
        <tr className="w-full ">
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            White Images
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Black Images
          </th>
          <th className="px-2 md:px-8 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Title
          </th>
          <th className="px-2  m py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Price
          </th>
          <th className="px-2 md:pl-2   py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <button
              className="flex gap-1 items-center"
              // onClick={handleSalesClick}
            >
              <span>Sales</span>
              {/* <span>
                {productsFilter.productsSearch.sortType === "sales" ? (
                  productsFilter.productsSearch.sortValue === "desc" ? (
                    <FontAwesomeIcon icon={faArrowUp} />
                  ) : (
                    <FontAwesomeIcon icon={faArrowDown} />
                  )
                ) : null}
              </span> */}
            </button>
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Categorie
          </th>
          <th className="px-2 md:px-4  py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Collection
          </th>
          <th className="px-2 md:px-8 py-1  border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Type
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            In Stock
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <button
              // onClick={handleDateClick}
              className="flex gap-1 items-center"
            >
              <span>Created At</span>{" "}
              {/* <span>
                {productsFilter.productsSearch.sortType === "createdAt" ? (
                  productsFilter.productsSearch.sortValue === "desc" ? (
                    <FontAwesomeIcon icon={faArrowUp} />
                  ) : (
                    <FontAwesomeIcon icon={faArrowDown} />
                  )
                ) : null}
              </span> */}
            </button>
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Updated Date
          </th>
          <th className="px-2 md:px-4 py-1 border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {products?.length === 0 ? (
          <tr className="opacity-40 font-bold text-xl mx-auto">
            <td colSpan={12} className="py-9 text-center">
              No Products, Add a product
            </td>
          </tr>
        ) : (
          products?.map((prd) => (
            <tr
              key={prd._id}
              className="hover:bg-gray-100 transition-all duration-300 border-[1px]"
            >
              <td className="px-2 ml-4 md:px-1 py-1 text-md ">
                <div className="flex gap-[4px] justify-center">
                  <img
                    src={prd.images.white?.front}
                    alt="White Front"
                    className="w-8 h-7 rounded-full object-cover"
                  />
                  <img
                    src={prd.images.white?.back}
                    alt="White Back"
                    className="w-8 h-7 rounded-full object-cover"
                  />
                </div>
              </td>
              <td className="px-2 ml-4 md:px-1 py-1 text-md justify-center">
                <div className="flex gap-[4px]">
                  <img
                    src={prd.images.black?.front}
                    alt="Black Front"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <img
                    src={prd.images.black?.back}
                    alt="Black Back"
                    className="w-7 h-7 rounded-full object-cover"
                  />
                </div>
              </td>
              <td className="px-2 md:px-1 py-1 text-xs font-semibold">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={prd.title}
                />
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">{prd.price}</td>
              <td className="px-2 md:pl-2 py-1 text-sm">{prd.sales}</td>
              <td className="px-2 md:px-1 py-1 text-sm">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={prd.category}
                />
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={prd.collections}
                />
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">
                {
                  <Highlighter
                    highlightClassName="bg-yellow-300 font-bold"
                    searchWords={[searchQuery]}
                    autoEscape={true}
                    textToHighlight={prd.type}
                  />
                }{" "}
                {prd.type === "discount"
                  ? ":" + prd.discount.value
                  : "" || prd.type === "sale"
                  ? ":" + prd.sale.value
                  : "" || ""}
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">
                {prd.inStock ? "Yes" : "No"}
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">
                {new Date(prd.createdAt).toLocaleDateString()}
              </td>
              <td className="px-2 md:px-1 py-1 text-sm">
                {prd.updatedDate === "0"
                  ? "Never"
                  : new Date(prd.updatedAt).toLocaleDateString()}
              </td>
              <td>
                <div className="flex justify-center items-center mr-4">
                  <FontAwesomeIcon
                    icon={faTrash}
                    className="text-red-600 cursor-pointer"
                    onClick={() => {
                      setProductToDelete(prd);
                      setIsConfirmModelOpen(true);
                    }}
                  />
                  <FontAwesomeIcon
                    icon={faPenToSquare}
                    className="text-green-700 cursor-pointer ml-3"
                    onClick={() => onEdit(prd)}
                  />
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
