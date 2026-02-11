import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  faHeart,
  faCartShopping,
  faAddressCard,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { addLoadedPage } from "../../../../Admin/api/loadingSlice";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import useScrollToSection from "../../../../Hooks/useScrollToSection";

NProgress.configure({ showSpinner: false, speed: 400, minimum: 0.3 });

const HeaderNav = () => {
  const { t, i18n } = useTranslation();

  const { wishLength } = useSelector((state) => state.wishList);
  const { cartLength: cartListLength, custom } = useSelector(
    (state) => state.cartList
  );

  const [isActive, setIsActive] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [activePath, setActivePath] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { preLoadedPages } = useSelector((state) => state.loading);
  const { lng } = useParams();
  const { scrollToSection } = useScrollToSection();
  const pathWithoutLanguage = location.pathname.split("/").slice(2).join("/");

  const duration = pathWithoutLanguage === "home" ? 0 : 800;

  const handleNavigation = async (page, componentLoader) => {
    if (preLoadedPages[page]) {
      navigate(`/${lng}/${page}`);
      return;
    }

    try {
      NProgress.start();
      await componentLoader();
      dispatch(addLoadedPage(page));
      NProgress.done();
      navigate(`/${lng}/${page}`);
    } catch (error) {
      console.error(`Error loading page: ${page}`, error);
    }
  };

  const handleToggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const topNotification = document.querySelector("#topNotification");
      if (topNotification && window.scrollY >= topNotification.offsetHeight) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setIsMobileView(isMobile);
      if (!isMobile) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileView && isMobileMenuOpen) {
      document.querySelector(".nav").addEventListener("mouseout", function () {
        setIsMobileMenuOpen(false);
      });
    }

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileView, isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      id="header"
      className={`px-6 py-2 md:py-0 flex items-center  text-white justify-between  absolute w-full z-40 transition-all duration-900 
        ${
          isActive
            ? "fixedHeader top-0 bg-black"
            : activePath === `/${lng}/home`
            ? "bg-transparent"
            : "bg-black"
        }`}
      aria-label={t("mainNavigation")}
    >
      <span
        className={`${
          isMobileView
            ? isMobileMenuOpen
              ? "bg-black block absolute top-[0px] left-0 h-screen w-screen opacity-80"
              : "opacity-0 hidden"
            : "hidden"
        }`}
        aria-hidden="true"
      ></span>
      <Link
        onClick={() => {
          window.scrollTo(0, 0);
        }}
        to={`/${lng}/home`}
        className="flex items-center z-10"
        aria-label={t("home")}
      >
        <LazyLoadImage
          className="w-10 h-10"
          src="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729427168/logoWhite_ermnaq.avif"
          alt="Weargoat Logo"
          width="auto"
          height="auto"
        />
        {i18n.language !== "ar" && (
          <LazyLoadImage
            className="hidden md:block w-20 "
            src="https://res.cloudinary.com/dtiidnqcq/image/upload/f_auto,q_auto/v1729427168/textWhite_owpekm.avif"
            alt="Weargoat Brand Name"
            width="auto"
            height="auto"
          />
        )}
      </Link>

      <nav
        aria-label={t("mainMenu")}
        className={`nav absolute top-full 
        px-4
          ${i18n.language !== "ar" ? "left-0" : " right-0"}
        py-5 w-full z-10 bg-transparent md:relative md:w-fit md:flex md:order-2  ${
          isMobileView ? (isMobileMenuOpen ? "block" : "hidden") : ""
        }`}
      >
        <ul
          className="list-none flex flex-col gap-5 md:gap-0 md:flex-row md:items-center"
          role="list"
        >
          <li
            className={`border-b-[1px] border-solid ml-1 w-fit border-[#d4d3d3bb] md:border-none  md:font-bold text-lg md:mx-3 liHoverColor liHoverBorder ${
              activePath === `/${lng}/home`
                ? "md:after:w-full text-green-800 "
                : "after:w-0"
            }`}
            role="listitem"
          >
            <button
              onClick={() =>
                handleNavigation("home", () => import("../../../Home/Home"))
              }
              className="px-2 md:py-2"
              aria-label={t("home")}
            >
              {t("home")}
            </button>
          </li>
          <li
            className={`border-b-[1px] border-solid ml-1 w-fit border-[#d4d3d3bb] md:border-none  md:font-bold text-lg md:mx-3 liHoverColor liHoverBorder ${
              activePath === `/${lng}/shop`
                ? "md:after:w-full text-green-800 "
                : "after:w-0"
            }`}
            role="listitem"
          >
            <button
              onClick={() =>
                handleNavigation(`shop`, () => import("../../../Shop/Shop"))
              }
              className="px-2 md:py-2"
              aria-label={t("shop")}
            >
              {t("shop")}
            </button>
          </li>
          <li
            className={`border-b-[1px]  w-fit ml-1 border-solid border-[#d4d3d3bb] md:border-none md:p-0 md:font-bold text-lg md:mx-3 liHoverColor liHoverBorder
          ${
            activePath === `/${lng}/collections`
              ? "md:after:w-full text-green-800"
              : "after:w-0"
          }
          `}
            role="listitem"
          >
            <button
              className=" px-2 md:py-2"
              aria-label={t("collections")}
              onClick={() =>
                handleNavigation(`collections`, () =>
                  import("../../../Collections/Collections")
                )
              }
            >
              {t("collections")}
            </button>
          </li>
          <li
            className={` border-b-[1px] w-fit ml-1 border-solid border-[#d4d3d3bb] md:border-none md:p-0 md:font-bold text-lg md:mx-3 liHoverColor liHoverBorder
          ${
            activePath === `/${lng}/aboutUs`
              ? "md:after:w-full text-green-800"
              : "after:w-0"
          }
          `}
            role="listitem"
          >
            <button
              className="px-2 md:py-2"
              aria-label={t("aboutUs")}
              onClick={() =>
                handleNavigation(`aboutUs`, () =>
                  import("../../../AboutUs/AboutUs")
                )
              }
            >
              {t("aboutUs")}
            </button>
          </li>
          <li
            className={` border-b-[1px] w-fit ml-1 border-solid border-[#d4d3d3bb] md:border-none md:p-0 md:font-bold text-lg md:mx-3 liHoverColor liHoverBorder
          ${
            activePath === `/${lng}/team/developers`
              ? "md:after:w-full text-green-800"
              : "after:w-0"
          }
          `}
            role="listitem"
          >
            <button
              className="px-2 md:py-2"
              aria-label={t("developers")}
              onClick={() =>
                handleNavigation(`team/developers`, () =>
                  import("../../../Developers/Developers")
                )
              }
            >
              {t("developers")}
            </button>
          </li>
        </ul>
      </nav>
      <button
        className=" order-3 md:hidden"
        onClick={toggleMobileMenu}
        aria-label={t("toggleMobileMenu")}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-menu"
      >
        <span
          className={`block h-[3px] bg-white w-[32px] sm:w-[35px] rounded transition-all duration-300 ${
            isMobileMenuOpen ? "rotate-45 translate-y-[11px]" : ""
          }`}
        ></span>
        <span
          className={`block h-[3px] bg-white w-[32px] sm:w-[35px] rounded my-[8px] transition-all duration-300 ${
            isMobileMenuOpen ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block h-[3px] bg-white w-[32px] sm:w-[35px] rounded transition-all duration-300 ${
            isMobileMenuOpen ? "-rotate-45 -translate-y-[11px]" : ""
          }`}
        ></span>
      </button>
      <ul
        className="flex items-center order-2 md:order-3 space-x-2"
        role="list"
        dir={i18n.language === "ar" ? "ltr" : "ltr"}
      >
        <li role="listitem">
          <button
            className="cursor-pointer liHoverColor text-xl relative"
            aria-label={t("contactUs")}
            title={t("contactUs")}
            onClick={() =>
              scrollToSection(pathWithoutLanguage, "footer", duration, 0)
            }
          >
            <FontAwesomeIcon icon={faAddressCard} size="lg" />
          </button>
        </li>
        <li role="listitem">
          <button
            onClick={() =>
              handleNavigation(`wishs`, () => import("../../../Wishs/WishList"))
            }
            className="cursor-pointer liHoverColor text-xl relative"
            aria-label={t("wishlist")}
            title={t("wishlist")}
          >
            <FontAwesomeIcon icon={faHeart} size="lg" />
            {wishLength > 0 && (
              <span className="absolute bottom-0 right-[-5px] bg-black ml-4 z-20 text-white rounded-full text-xs px-1 flex items-center justify-center">
                {wishLength > 9 ? `+${wishLength}` : wishLength}
              </span>
            )}
          </button>
        </li>
        <li role="listitem">
          <button
            onClick={() =>
              handleNavigation(`cart`, () => import("../../../Cart/Cart"))
            }
            className="cursor-pointer liHoverColor text-xl relative"
            aria-label={t("cart")}
            title={t("cart")}
          >
            <FontAwesomeIcon icon={faCartShopping} size="lg" />
            {cartListLength + custom.length > 0 && (
              <span className="absolute bottom-0 right-[-5px] bg-black ml-4 z-20 text-white rounded-full text-xs px-1 flex items-center justify-center">
                {cartListLength + custom.length > 9
                  ? `+${cartListLength + custom.length}`
                  : cartListLength + custom.length}
              </span>
            )}
          </button>
        </li>
      </ul>
    </header>
  );
};

export default HeaderNav;
