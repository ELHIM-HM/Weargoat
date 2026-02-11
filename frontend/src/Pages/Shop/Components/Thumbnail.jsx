import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Import useTranslation hook
import { LazyLoadImage } from "react-lazy-load-image-component";

const Thumbnails = () => {
  const { t,i18n } = useTranslation(); // Initialize the useTranslation hook

  return (
    <section className="relative mt-[70px]">
      <div className="absolute inset-0 bg-black opacity-20 z-10"></div>

      <LazyLoadImage
        alt={t("shop")} // Translate alt text if needed
        className="w-full h-56 object-cover object-top"
        src="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1725380689/TrendT-shirt_dfcahf.avif"
        width="auto"
        height="auto"
      />
      <div className="absolute inset-0 flex justify-center items-center z-20">
        <nav aria-label="breadcrumb" className="flex items-center">
          <Link to="/" className="text-xl sm:text-3xl font-bold text-white">
            {t("home")}
          </Link>
          <FontAwesomeIcon
            icon={faAngleRight}
            size="xl"
            className={`mx-2 text-white mt-2 ${i18n.language == "ar"? "rotate-180":""}`}
            aria-hidden="true"
          />
          <h2 className="text-xl sm:text-3xl font-extrabold text-white">{t("shop")}</h2>
        </nav>
      </div>
    </section>
  );
};

export default Thumbnails;
