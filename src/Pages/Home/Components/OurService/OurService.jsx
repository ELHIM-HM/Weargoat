import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

import ServiceComp from "./ServiceComp";

const OurService = () => {
  const { t, i18n } = useTranslation();
  

  return (
    <section
      className="mt-24 xs:sm:mt-10 container mx-auto px-4 py-8 max-w-sm xs:max-w-sm sm:max-w-lg xs:sm:flex xs:sm:flex-col md:max-w-2xl lg:max-w-[56rem] xl:max-w-[80%] mb-10"
      aria-labelledby="our-services-heading"
    >
      <header className="text-center mb-14">
        <h2 id="our-services-heading" className="text-3xl font-bold">
          {t("ourServices.heading")}
        </h2>
      </header>
      <ServiceComp
        image="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403244/qualityClothes_chjm79.avif"
        title={t("ourServices.premiumQualityFabrics.title")}
        description={t("ourServices.premiumQualityFabrics.description")}
        icon="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403245/knitting_bk84qk.avif"
      />
      <ServiceComp
        image="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403245/goodPrice_riklpo.avif"
        title={t("ourServices.bestPriceInMarket.title")}
        description={t("ourServices.bestPriceInMarket.description")}
        icon={
          i18n.language == "ar"
            ? ""
            : "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403244/price-tag_z4gwyz.avif"
        }
        order={true}
      />
      <ServiceComp
        image="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403245/prenting_ugf1oy.avif"
        title={t("ourServices.innovativePrintingTechnology.title")}
        description={t("ourServices.innovativePrintingTechnology.description")}
        icon="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725403245/inkjet_lencgx.avif"
      />
    </section>
  );
};

export default OurService;
