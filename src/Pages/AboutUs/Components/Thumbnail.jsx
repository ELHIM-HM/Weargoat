import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';

const Thumbnails = () => {
  const { t } = useTranslation();

  return (
    <section className="relative mt-[70px]">
      <div className="absolute inset-0 bg-black opacity-20 z-10"></div>
      <img
        src="https://files.cdn.printful.com/upload/og-image-tag/c7/c742d815d319c3ecbaebfb4ff2922f43_l?v=1576220247"
        alt={t('aboutPage.thumbnails.altText')}
        className="w-full h-56 object-cover object-bottom brightness-50 blur-sm"
        loading="lazy"
      />
      <div className="absolute inset-0 flex justify-center items-center z-20">
        <nav aria-label="breadcrumb" className="flex items-center">
          <Link to="/" className="text-3xl font-bold text-white">
            {t('aboutPage.thumbnails.home')}
          </Link>
          <FontAwesomeIcon
            icon={faAngleRight}
            size="xl"
            className="mx-2 text-white mt-2"
            aria-hidden="true"
          />
          <p className="text-5xl font-extrabold text-white">{t('aboutPage.thumbnails.aboutUs')}</p>
        </nav>
      </div>
    </section>
  );
};

export default Thumbnails;
