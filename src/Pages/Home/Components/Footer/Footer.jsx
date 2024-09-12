import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import ListOfLink from "./ListOfLink";
import { useTranslation } from "react-i18next";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useGetAllCategorysQuery } from "../../../../Admin/api/categorysApiSlice";
import { useGetAllCollectionsQuery } from "../../../../Admin/api/collectionsApiSlice";

const Footer = () => {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();

  const { data: categorys } = useGetAllCategorysQuery({ page: 1, limit: 5 });
  const { data: collections } = useGetAllCollectionsQuery({
    page: 1,
    limit: 5,
  });

  const getItemLangue = (item, view) => {
    if (!item) return ""; // handle case when item is undefined
    if (i18n.language === "ar") {
      return view === "category" ? item.categoryAr : item.collectionAr;
    }
    if (i18n.language === "fr") {
      return view === "category" ? item.categoryFr : item.collectionFr;
    }
    if (i18n.language === "en") {
      return view === "category" ? item.categoryEn : item.collectionEn;
    }
    return ""; // Default empty return if no match
  };

  const list1 = categorys?.categorys?.map(
    (key) =>
      key.status && {
        name: getItemLangue(key, "category"),
        element: "shop-display",
        page: "/shop",
        value: { en: key.categoryEn, ar: key.categoryAr, fr: key.categoryFr },
      }
  );

  const list2 = [
    { name: t("footer.navigation.home"), page: "/", element: "" },
    { name: t("footer.navigation.shop"), page: "/shop", element: "" },
    { name: t("footer.navigation.aboutUs"), page: "/aboutUs", element: "" },
    { name: t("footer.navigation.wishlist"), page: "/wishs", element: "" },
    { name: t("footer.navigation.cart"), page: "/cart", element: "" },
  ];

  const list3 = collections?.collections?.map(
    (key) =>
      key.status && {
        name: getItemLangue(key, "collection"),
        element: "shop-display",
        page: "/shop",
        value: {
          en: key.collectionEn,
          ar: key.collectionAr,
          fr: key.collectionFr,
        },
      }
  );

  const list4 = [
    { name: t("footer.navigation.shipping"), page: "/", element: "" },
    { name: t("footer.navigation.qa"), page: "/", element: "" },
    { name: t("footer.navigation.privacy"), page: "/", element: "" },
  ];

  return (
    <footer
      id="footer"
      className="bg-gray-50 xs:pt-6 sm:pt-8 md:pt-8 xs:sm:flex xs:sm:flex-col lg:grid lg:grid-cols-6 lg:pt-16 lg:px-4"
      aria-labelledby="footer-title"
    >
      <div className="xs:flex xs:flex-col xs:px-10 xs:py-4 xs:gap-4 xs:w-[80%] xs:mx-auto lg:p-0 lg:col-span-2">
        <div className="w-fit mx-auto flex flex-row">
          <LazyLoadImage
            className="w-[50px] h-[50px] xl:w-[70px] xl:h-[70px] object-cover object-center"
            src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725374665/ut350lnz1q3szlqind0p.png"
            alt="WearGoat Logo"
            width="auto"
            height="auto"
          />
          <LazyLoadImage
            className="w-[100px] object-contain"
            src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725374665/tvwat6j9ybopfdbvecyr.png"
            alt="WearGoat Brand Name"
            width="auto"
            height="auto"
          />
        </div>
        <h2 id="footer-title" className="text-xl w-fit mx-auto text-gray-600">
          {t("footer.contactUs")}
        </h2>
        <address className="flex flex-col items-center gap-2 w-fit mx-auto">
          <p className="text-lg">
            <strong>{t("footer.phone")}</strong>{" "}
            <div>
              <a href={`tel:+${import.meta.env.VITE_SUPPORT_NUMBER_1}`}>
                {import.meta.env.VITE_SUPPORT_NUMBER_1}
              </a>{" "}
              /{" "}
              <a href={`tel:+${import.meta.env.VITE_SUPPORT_NUMBER_2}`}>
                {import.meta.env.VITE_SUPPORT_NUMBER_2}
              </a>{" "}
              /{" "}
            </div>
          </p>
          <p className="text-lg">
            <strong>{t("footer.email")}</strong>{" "}
            <a href="mailto:HishamFougoug@gmail.com">HishamFougoug@gmail.com</a>
          </p>
        </address>
        <div className="flex flex-row gap-6 w-fit mx-auto">
          <a
            href="#"
            aria-label={t("footer.facebook")}
            className="text-black hover:text-blue-600 transition-colors duration-300"
          >
            <FontAwesomeIcon icon={faFacebook} className="w-[25px] h-[25px]" />
          </a>
          <a
            href="https://www.instagram.com/wearegoat_official/"
            aria-label={t("footer.instagram")}
            className="text-black hover:text-pink-500 transition-colors duration-300"
          >
            <FontAwesomeIcon icon={faInstagram} className="w-[25px] h-[25px]" />
          </a>
          <a
            href="#"
            aria-label={t("footer.tiktok")}
            className="text-black hover:text-black transition-colors duration-300"
          >
            <FontAwesomeIcon icon={faTiktok} className="w-[25px] h-[25px]" />
          </a>
        </div>
      </div>

      <div className="grid xs:grid-cols-2 xs:gap-8 xs:gap-x-6 xs:p-4 xs:pt-0 xs:w-[80%] sm:w-[60%] xs:mx-auto lg:grid-cols-4 lg:p-0 lg:col-span-4 lg:w-[80%] lg:justify-center">
        <ListOfLink
          id="Categories"
          title={t("footer.categories")}
          links={list1}
        />
        <ListOfLink
          id="Collections"
          title={t("footer.collections")}
          links={list3}
          left={true}
        />
        <ListOfLink id="Pages" title={t("footer.pages")} links={list2} />
        <ListOfLink
          id="Resources"
          title={t("footer.resources")}
          links={list4}
          left={true}
        />
      </div>

      <hr className="border-gray-400 mt-6 lg:col-span-6" />
      <div className="flex flex-row justify-center py-4 lg:col-span-6 lg:justify-normal lg:px-8">
        <div className="flex flex-row items-center gap-1">
          <p className="text-gray-600">&copy; {currentYear} </p>
          <div className="w-fit mx-auto flex flex-row gap-0.5">
            <LazyLoadImage
              className="w-[16px] h-[16px] object-cover object-center"
              src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725374665/ut350lnz1q3szlqind0p.png"
              alt="WearGoat Logo"
              width="auto"
              height="auto"
            />
            <LazyLoadImage
              className="w-[70px] object-contain mt-1"
              src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725374665/tvwat6j9ybopfdbvecyr.png"
              alt="WearGoat Brand Name"
              width="auto"
              height="auto"
            />
          </div>
          <p className="text-gray-600"> {t("footer.allRightsReserved")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
