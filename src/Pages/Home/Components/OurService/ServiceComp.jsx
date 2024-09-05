import React, { useState, useEffect } from "react";
import useIntersectionObserver from "./useIntersectionObserver";
import { useTranslation } from "react-i18next";

import { LazyLoadImage } from "react-lazy-load-image-component";

const ServiceComp = ({ title, description, image, icon, order = false }) => {
  const [setRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  const [hasAnimated, setHasAnimated] = useState(false); // Track animation state
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    if (isVisible && !isRTL) {
      setHasAnimated(true); // Set animation state to true when element becomes visible
    }
  }, [isVisible, isRTL]);

  return (
    <article
      className={`xs:sm:flex xs:sm:flex-col mt-8 md:flex-row md:grid md:grid-cols-2 md:items-center ${
        order
          ? "md:rounded-r-full md:bg-gradient-to-l from-gray-300 via-gray-100 to-white"
          : "md:rounded-l-full md:bg-gradient-to-r from-gray-300 via-100 to-white"
      } lg:h-[350px] xl:h-[500px]`}
      ref={setRef}
      aria-labelledby={`service-title-${title}`}
      aria-describedby={`service-desc-${title}`}
    >
      <div
        className={`${
          order
            ? `md:flex md:justify-center md:ml-16 ${
                hasAnimated ? `md:animate-slide-in-left` : "md:opacity-0"
              }`
            : `md:flex md:justify-center md:mr-16 ${
                hasAnimated ? "md:animate-slide-in-right" : "md:opacity-0"
              }`
        } ${isRTL ? "md:opacity-100" : ""}`}
      >
        <LazyLoadImage
          className="rounded-lg object-cover md:w-[200px] md:h-[200px] md:rounded-full lg:w-[300px] lg:h-[300px] xl:w-[400px] xl:h-[400px] 2xl:w-[450px] 2xl:h-[450px]"
          src={image}
          alt={`${title} image`} // More descriptive alt text
        />
      </div>
      <div
        className={`flex flex-col ${
          order
            ? `md:row-start-1 ${
                hasAnimated ? "md:animate-slide-in-left" : "md:opacity-0"
              }`
            : `${hasAnimated ? "md:animate-slide-in-right" : "md:opacity-0"}`
        } ${isRTL ? "md:opacity-100" : ""} `}
      >
        {icon && (
          <LazyLoadImage
            className="mt-4 w-[48px] h-[48px] mb-4 lg:w-[64px] lg:h-[64px]"
            src={icon}
            alt={`${title} icon`} // More descriptive alt text
          />
        )}
        <h2
          id={`service-title-${title}`}
          className="text-2xl lg:text-3xl font-medium mb-4"
        >
          {title}
        </h2>
        <p id={`service-desc-${title}`} className="text-md mb-6 lg:text-lg">
          {description}
        </p>
      </div>
    </article>
  );
};

export default ServiceComp;
