import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTshirt,
  faPencilRuler,
  faTruck,
  faHandshake,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useScrollToSection from "../../../Hooks/useScrollToSection";
import usePageNavigation from "../../../Hooks/usePageNavigation";


const AboutUsPage = () => {
  const { t } = useTranslation();
  const { scrollToSection } = useScrollToSection();
  const { handleNavigation } = usePageNavigation();
  const {lng} = useParams()

  const onShopClick = async () => {
    await handleNavigation('shop', () => import("../../Shop/Shop"));
  };

  return (
    <main className="bg-white text-black">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('src/assets/aboutBack.png')",
        }}
      >
        <div
          className="absolute inset-0 bg-black opacity-70"
          aria-hidden="true"
        ></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">
              {t("aboutPage.welcomeMessage")}
            </h1>
            <p className="text-xl">{t("aboutPage.tagline")}</p>
          </div>
        </div>
      </section>

      {/* About WearGoat */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            {t("aboutPage.aboutWearGoat.title")}
          </h2>
          <p className="text-xl mb-4">
            {t("aboutPage.aboutWearGoat.paragraph1")}
          </p>
          <p className="text-xl">{t("aboutPage.aboutWearGoat.paragraph2")}</p>
        </div>
      </section>

      {/* Our Services */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t("aboutPage.servicesTitle")}
          </h2>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            role="list"
          >
            <div className="text-center" role="listitem">
              <FontAwesomeIcon
                icon={faTshirt}
                size="3x"
                className="text-black mb-4"
                aria-hidden="true"
              />
              <h3 className="text-xl font-semibold mb-2">
                {t("aboutPage.services.preDesignedCollections")}
              </h3>
              <p>{t("aboutPage.services.preDesignedCollectionsDescription")}</p>
            </div>
            <div className="text-center" role="listitem">
              <FontAwesomeIcon
                icon={faPencilRuler}
                size="3x"
                className="text-black mb-4"
                aria-hidden="true"
              />
              <h3 className="text-xl font-semibold mb-2">
                {t("aboutPage.services.customDesignUpload")}
              </h3>
              <p>{t("aboutPage.services.customDesignUploadDescription")}</p>
            </div>
            <div className="text-center" role="listitem">
              <FontAwesomeIcon
                icon={faTruck}
                size="3x"
                className="text-black mb-4"
                aria-hidden="true"
              />
              <h3 className="text-xl font-semibold mb-2">
                {t("aboutPage.services.cashOnDelivery")}
              </h3>
              <p>{t("aboutPage.services.cashOnDeliveryDescription")}</p>
            </div>
            <div className="text-center" role="listitem">
              <FontAwesomeIcon
                icon={faHandshake}
                size="3x"
                className="text-black mb-4"
                aria-hidden="true"
              />
              <h3 className="text-xl font-semibold mb-2">
                {t("aboutPage.services.personalTouch")}
              </h3>
              <p>{t("aboutPage.services.personalTouchDescription")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          {t("aboutPage.howItWorksTitle")}
        </h2>
        <div className="max-w-4xl mx-auto">
          <ol className="list-decimal pl-6 space-y-6">
            {Array.isArray(
              t("aboutPage.howItWorks", { returnObjects: true })
            ) &&
              t("aboutPage.howItWorks", { returnObjects: true }).map(
                (step, index) => (
                  <li key={index} className="text-lg">
                    <span className="font-semibold">{step.title}:</span>{" "}
                    {step.description}
                  </li>
                )
              )}
          </ol>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            {t("aboutPage.cta.readyMessage")}
          </h2>
          <p className="text-xl mb-8">{t("aboutPage.cta.startDesigning")}</p>
          <div className="space-x-1 ">
            <button
              onClick={onShopClick}
              className="bg-white text-black px-8 py-3 mx-1 rounded-full font-semibold hover:bg-[#d4d3d3bb] hover:text-white transition duration-300 my-2 md:my-0"
              aria-label={t("aboutPage.cta.shopDesigns")}
            >
              {t("aboutPage.cta.shopDesigns")}
            </button>
            <button
              className="bg-white text-black px-8 py-3 mx-1 rounded-full font-semibold hover:bg-[#d4d3d3bb] hover:text-white transition duration-300 my-4 md:my-0"
              onClick={() => scrollToSection('home','custom',0,0)}
              aria-label={t("aboutPage.cta.createCustomDesign")}
            >
              {t("aboutPage.cta.createCustomDesign")}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutUsPage;
