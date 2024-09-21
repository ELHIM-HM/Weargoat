import React from "react";
import { useTranslation } from "react-i18next";

const LayoutButtons = ({ layout, handleLayoutChange }) => {
  const { t } = useTranslation(); // Initialize translation function

  const layouts = [
    { id: 1, name: t("shopPage.Single column"), visibleOn: "xs" },
    { id: 2, name: t("shopPage.Two columns"), visibleOn: "sm" },
    { id: 3, name: t("shopPage.Three columns"), visibleOn: "md" },
  ];

  return (
    <div
      className="flex items-center"
      role="group"
      aria-label={t("shopPage.Layout options")}
    >
      {layouts?.map(({ id, name, visibleOn }) => (
        <button
          key={id}
          className={`h-8 px-2 rounded-md ${
            visibleOn === "xs" ? "hidden sm:block md:hidden" : "hidden sm:block"
          }`}
          onClick={() => handleLayoutChange(id)}
          aria-pressed={layout === id}
          aria-label={`${name} ${t("shopPage.layout")}`}
        >
          <span className="sr-only">{name}</span>
          <div className="flex space-x-1" aria-hidden="true">
            {[...Array(id)].map((_, index) => (
              <div
                key={index}
                className="w-[2px] h-5 bg-black rounded-md mx-1"
              ></div>
            ))}
          </div>
        </button>
      ))}
    </div>
  );
};

export default LayoutButtons;
