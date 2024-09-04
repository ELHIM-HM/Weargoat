// CategoryAndCollectionManagement.js

import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";

import { CategoryOrCollectionModal, CollectionTable } from "./utils";

import Spinner from "../../../Pages/GeneralComponents/Spinner";

const CategoryAndCollectionManagement = ({
  categorys,
  isLoadingCategorys,
  collections,
  isLoadingCollections,
  view,
  setView,
  currentPage,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [modelGoal, setModelGoal] = useState(null);

  if (isLoadingCategorys || isLoadingCollections) return <Spinner />;

  const handleEdit = (item) => {
    setModelGoal("update");
    setModalOpen(true);
    setItemToEdit(item);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-2">
        Manage {view === "categorys" ? "categorys" : "collections"}:
      </h1>
      <div className="bg-white px-3 py-2 rounded shadow-lg">
        <div className="flex items-center mb-2 flex-wrap sm:flex-nowrap">
          <span></span>
          <button
            onClick={() => {
              setModelGoal("add");
              setModalOpen(true);
            }}
            className="bg-black border text-white px-2 py-2 text-nowrap  rounded text-sm md:hover:text-black hover:md:bg-transparent transition-all duration-300"
          >
            <FontAwesomeIcon icon={faPen} className="text-sm mr-2 " />
            New {view === "categorys" ? "category" : "collection"}
          </button>
        </div>
        <div className="mb-4 w-full flex items-center gap-0">
          <button
            onClick={() => setView("categorys")}
            className={`${
              view === "categorys"
                ? "bg-slate-100 border-slate-400 md:hover:bg-slate-100"
                : ""
            } px-4 py-2  w-1/2 transition-all duration-[0.9s] border-b border-transparent text-sm sm:text-[15px]`}
          >
            Categories
          </button>
          <button
            onClick={() => setView("collections")}
            className={`${
              view === "collections"
                ? "bg-slate-100  border-slate-400 md:hover:bg-slate-100"
                : ""
            } px-4 py-2 rounded transition-all duration-[0.9s] w-1/2 border-b border-transparent text-sm sm:text-[15px]`}
          >
            Collections
          </button>
        </div>
        <CollectionTable
          view={view}
          categories={categorys}
          collections={collections}
          onEdit={handleEdit}
        />
      </div>
      <CategoryOrCollectionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        modelGoal={modelGoal}
        view={view}
        itemToEdit={itemToEdit}
      />
    </div>
  );
};

export default CategoryAndCollectionManagement;
