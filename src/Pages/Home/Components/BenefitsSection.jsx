import React from "react";
import { useTranslation } from "react-i18next"; // Import useTranslation hook
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTshirt,
  faTruck,
  faStickyNote,
  faSmile,
} from "@fortawesome/free-solid-svg-icons";

const BenefitsSection = () => {
  const { t, i18n } = useTranslation(); // Initialize translation function

  const benefits = [
    {
      icon: faTshirt,
      title: t("benefits.premiumQuality"),
    },
    {
      icon: faStickyNote,
      title: t("benefits.customDesigns"),
    },
    {
      icon: faTruck,
      title: t("benefits.fastShipping"),
    },
    {
      icon: faSmile,
      title: t("benefits.satisfactionGuarantee"),
    },
  ];

  return (
    <section
      className="py-16 lg:py-8 lg:px-20"
      aria-labelledby="benefits-heading"
    >
      <div className="px-4">
        <h2
          id="benefits-heading"
          className="text-2xl font-bold text-center mb-8"
        >
          {t("benefits.keyBenefits")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <article
              key={index}
              className="flex items-center xs:justify-start justify-center md:justify-normal bg-white rounded-lg shadow-md p-6 transition-transform duration-300 md:hover:scale-105"
              aria-labelledby={`benefit-title-${index}`}
              aria-describedby={`benefit-desc-${index}`}
            >
              <div
                className={`flex-shrink-0 ${
                  i18n.language === "ar" ? "ml-4" : "mr-4"
                }  `}
              >
                <FontAwesomeIcon
                  icon={benefit.icon}
                  className="text-3xl text-black"
                  aria-hidden="true"
                />
              </div>
              <h3
                id={`benefit-title-${index}`}
                className="text-xl font-semibold"
              >
                {benefit.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
