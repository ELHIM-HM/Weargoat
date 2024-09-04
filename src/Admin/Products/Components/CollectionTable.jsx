import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPenToSquare } from "@fortawesome/free-solid-svg-icons";

const CollectionTable = ({ view,setView,categories, collections,  }) => { //onEdit, onDelete

  // Determine which data to display based on the current view
  const dataToDisplay = view === "categorys" ? categories.categorys : collections.collections;

  return (
    <div className="bg-white">
      <div className="flex text-center items-center">
        <div
          className={`relative flex items-center justify-center w-1/2 hover:bg-slate-50 transition-all duration-300 border-b-[1px] border-transparent hover:border-slate-300 py-2 cursor-pointer ${
            view === "collections" ? "bg-slate-200 border-slate-300" : ""
          }`}
          onClick={() => setView("collections")}
        >
          <span className="hidden md:block text-[10px] font-normal md:text-sm md:font-semibold">
            Collections
          </span>
        </div>
        <div
          className={`relative flex items-center justify-center w-1/2 hover:bg-slate-50 transition-all duration-300 border-b-[1px] border-transparent hover:border-slate-300 py-2 cursor-pointer ${
            view === "categorys" ? " border-slate-300" : ""
          }`}
          onClick={() => setView("categorys")}
        >
          <span className="hidden md:block text-[10px] font-normal md:text-sm md:font-semibold">
            Categories
          </span>
        </div>
      </div>
      <table className="leading-normal overflow-auto max-w-full block">
        <thead>
          <tr className="w-full">
            <th className="px-2 md:px-4 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              ID
            </th>
            <th className="px-2 md:px-4 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Image
            </th>
            <th className="px-2 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Title
            </th>
            <th className="px-2 md:px-4 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Number Of Products
            </th>
            <th className="px-2 md:px-4 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Status
            </th>
            <th className="px-2 md:px-4 py-1 border-b-2 w-1/5 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          { dataToDisplay.length === 0 ? (
            <tr className="opacity-40 font-bold text-xl mx-auto">
              <td colSpan={6} className="py-9 text-center">
                No {view}, Add a {view}
              </td>
            </tr>
          ) : (
            dataToDisplay.map((item) => (
              <tr
                key={item._id}
                className="hover:bg-gray-100 transition-all duration-300 border-[1px]"
              >
                <td className="px-2 md:px-1 py-1 text-sm text-center">
                  {item._id}
                </td>
                <td className="px-2 md:px-1 py-1 text-sm">
                  <img
                    src={item.image}
                    alt={`${view} image cover`}
                    className="w-8 h-7 rounded-full object-cover"
                  />
                </td>
                <td className="px-2 md:px-1 py-1 text-xs font-semibold">
                  {item.name}
                </td>
                <td className="px-2 md:px-1 py-1 text-sm">{item.totalProducts}</td>
                <td className="px-2 md:px-1 py-1 text-sm">
                  {item.status ? "Active" : "Inactive"}
                </td>
                <td className="px-2 md:px-1 py-1">
                  <div className="flex justify-center items-center">
                    {(item.totalProducts === 0) && ( 
                      <FontAwesomeIcon
                        icon={faTrash}
                        className="text-red-600 cursor-pointer"
                        // onClick={() => onDelete(item)}
                      />
                    )}
                    <FontAwesomeIcon
                      icon={faPenToSquare}
                      className="text-green-700 cursor-pointer ml-3"
                      // onClick={() => onEdit(item)}
                    />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CollectionTable;
