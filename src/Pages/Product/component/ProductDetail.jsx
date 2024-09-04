import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Accordion from "../../GeneralComponents/Accordion";
import { LazyLoadImage } from "react-lazy-load-image-component";

const ProductDetail = ({ description, image, title, category }) => {
  const [opneAccordion, setOpneAccordion] = useState("A");
  const { t } = useTranslation();

  const handleToggle = (accordoinTitle) => {
    setOpneAccordion((prev) => (prev === accordoinTitle ? "" : accordoinTitle));
  };

  const A = (
    <div
      className={`md:flex flex-row gap-4 lg:mt-14 lg:gap-10 transition-opacity duration-500 ease-in-out ${
        opneAccordion === "A" ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4 ">
          {t("productPage.elegantTrendy")} {`${title} ${category}`}
        </h2>

        <p className="mb-8 lg:mb-14">{description}</p>
        <ul className="text-base text-gray-600 list-disc px-4 flex flex-col gap-2">
          <li>{t("productPage.madeFrom")}</li>
          <li>{t("productPage.stormFlap")}</li>
          <li>{t("productPage.colorVary")}</li>
          <li>{t("productPage.harnessCoverage")}</li>
          <li>{t("productPage.shoulderMotion")}</li>
        </ul>
      </div>

      <div className="relative inline-block ">
        <LazyLoadImage
          src={image}
          alt={t("productPage.elegantTrendy")}
          className="w-full object-cover rounded-3xl lg:w-[600px] lg:h-[350px]"
          width="auto"
          height="auto"
        />
        {/* <div className="absolute top-1/3 right-14 transform -translate-y-1/2 translate-x-1/2">
          <div className="relative flex items-center justify-center ">
            <img
              src={qualityClothes}
              alt={t("productPage.elegantTrendy")}
              className="w- h-[490px] rounded-full border-4 border-white shadow-lg"
            />
          </div>
          <div>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="circlePath"
                  d="
        M 47, 12
        a 20,20 0 1,1 0,75
        a 20,20 0 1,1 0,-75
      "
                />
              </defs>
              <text fill="white" className="text-[9px] font-semibold">
                <textPath href="#circlePath" startOffset="0%">
                  {t("productPage.premium")} {title} {category}
                </textPath>
              </text>
            </svg>
          </div>
        </div> */}
      </div>
    </div>
  );

  const B = (
    <div
      className={`transition-opacity duration-500 ease-in-out ${
        opneAccordion === "B" ? "opacity-100" : "opacity-0"
      }`}
    >
      <h2 className="text-lg font-semibold mb-4">
        {t("productPage.shippingPolicy")}
      </h2>
      <ul className="text-base text-gray-600 list-disc px-4 flex flex-col gap-2 mb-8">
        <li>{t("productPage.shippingPolicyDetail1")}</li>
        <li>{t("productPage.shippingPolicyDetail2")}</li>
        <li>{t("productPage.shippingPolicyDetail3")}</li>
      </ul>
      <h2 className="text-lg font-semibold mb-4">
        {t("productPage.shippingQuality")}
      </h2>
      <p>{t("productPage.shippingQualityDetail")}</p>
    </div>
  );

  // const C = (
  //   <div
  //     className={`transition-opacity duration-500 ease-in-out ${
  //       opneAccordion === "C" ? "opacity-100" : "opacity-0"
  //     }`}
  //   >
  //     {t("productPage.soon")}
  //   </div>
  // );

  return (
    <div className="xs:px-2 sm:px-2 container mx-auto px-4 py-8 max-w-sm xs:max-w-sm  sm:max-w-lg md:max-w-2xl  lg:max-w-[56rem]  xl:max-w-[80%] ">
      <div className="block md:hidden transition-opacity duration-500 ease-in-out">
        <Accordion
          title={t("productPage.productDescription")}
          isOpen={opneAccordion === "A"}
          onToggle={() => handleToggle("A")}
        >
          {A}
        </Accordion>
        <Accordion
          title={t("productPage.shippingInformation")}
          isOpen={opneAccordion === "B"}
          onToggle={() => handleToggle("B")}
        >
          {B}
        </Accordion>
        {/* <Accordion
          title={t("productPage.productReviews")}
          isOpen={opneAccordion === "C"}
          onToggle={() => handleToggle("C")}
        >
          {C}
        </Accordion> */}
      </div>
      <div className="hidden md:flex justify-around border-b-2 border-gray-300">
        <button
          className={`pb-2 ${
            opneAccordion === "A" ? "border-b-2 border-black" : ""
          }`}
          onClick={() => handleToggle("A")}
          aria-label={t("productPage.productDescription")}
        >
          {t("productPage.productDescription")}
        </button>
        <button
          className={`pb-2 ${
            opneAccordion === "B" ? "border-b-2 border-black" : ""
          }`}
          onClick={() => handleToggle("B")}
          aria-label={t("productPage.shippingInformation")}
        >
          {t("productPage.shippingInformation")}
        </button>
        {/* <button
          className={`pb-2 ${
            opneAccordion === "C" ? "border-b-2 border-black" : ""
          }`}
          onClick={() => handleToggle("C")}
          aria-label={t("productPage.productReviews")}
        >
          {t("productPage.productReviews")}
        </button> */}
      </div>
      <div className="hidden md:block mt-8">
        {opneAccordion === "A" && A}
        {opneAccordion === "B" && B}
        {opneAccordion === "C" && C}
      </div>
    </div>
  );
};

export default ProductDetail;
