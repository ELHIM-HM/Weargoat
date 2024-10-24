import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faPlus,
  faMinus,
  faArrowLeft,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  removeCustomDesign,
  removeFromCart,
  setCart,
  updateCart,
  updateCustomDesign,
} from "../../../Admin/api/cart/cartSlice";
import { useGetCartListQuery } from "../../../Admin/api/usersApiSlice";
import NProgress from "nprogress";
import { addLoadedPage } from "../../../Admin/api/loadingSlice";
import usePageNavigation from "../../../Hooks/usePageNavigation";
import addCloudinaryTransformation from "../../../utils/transformImageUrl";
NProgress.configure({ showSpinner: false, speed: 400, minimum: 0.3 });

const CartShow = () => {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { lng } = useParams();

  const { cartList, cartLength, userId, custom, totalOrderPrice } = useSelector(
    (state) => state.cartList
  );
  const { preLoadedPages } = useSelector((state) => state.loading);
  const { handleNavigation } = usePageNavigation();

  const { data, isLoading } = useGetCartListQuery(userId, {
    skip: cartList.length === cartLength,
  });

  useEffect(() => {
    if (data) {
      dispatch(setCart(data));
    }
  }, [data]);

  const handleSizeChangeCustom = (index, newSize) => {
    dispatch(updateCustomDesign({ index, updates: { size: newSize } }));
  };

  const handleQuantityChangeCustom = (index, newQuantity) => {
    dispatch(updateCustomDesign({ index, updates: { quantity: newQuantity } }));
  };

  const handleIncrementCustom = (index) => {
    const currentQuantity = custom[index].quantity || 1;
    dispatch(
      updateCustomDesign({ index, updates: { quantity: currentQuantity + 1 } })
    );
  };

  const onShopClick = async () => {
    await handleNavigation(`shop`, () => import("../../Shop/Shop"));
  };

  const handleDecrementCustom = (index) => {
    const currentQuantity = custom[index].quantity || 1;
    if (currentQuantity > 1) {
      dispatch(
        updateCustomDesign({
          index,
          updates: { quantity: currentQuantity - 1 },
        })
      );
    }
  };

  const handleNoteChange = (index, e) => {
    dispatch(
      updateCustomDesign({
        index,
        updates: { note: e.target.value },
      })
    );
  };

  const handleRemoveCustomDesign = (index) => {
    dispatch(removeCustomDesign(index));
  };

  const calculateSubtotal = (price, quantity) => {
    const subTotal = Math.floor(price * quantity);
    return subTotal;
  };

  const handleShippingClick = async () => {
    if (preLoadedPages["/shipping"]) {
      navigate(`/${lng}/shipping`);
      return;
    }

    try {
      NProgress.start();
      await import("../../Shipping/Shipping");
      dispatch(addLoadedPage("/shipping"));

      NProgress.done();
      navigate(`/${lng}/shipping`);
    } catch (error) {
      console.error(`Error loading  shipping}`, error);
    }
  };

  return (
    <main className="container w-3/4 mx-auto  px-4 py-8 mt-10 md:mt-16">
      {cartLength === 0 && custom.length === 0 ? (
        <section
          aria-live="polite"
          className="flex justify-center items-center flex-col h-[70vh]"
        >
          <p className="text-2xl opacity-[0.8] text-center">
            {t("cartPage.empty")}
          </p>
          <button
            onClick={onShopClick}
            aria-label={t("cartPage.back_to_shop")}
            className="bg-black text-white my-2 border px-8 py-2 rounded-md border-black hover:bg-white hover:text-black transition-all duration-300"
          >
            <FontAwesomeIcon
              icon={faArrowLeft}
              aria-hidden="true"
              className={`${
                i18n.language == "ar" ? "rotate-180 ml-4" : "mr-4"
              } `}
            />
            {t("cartPage.back_to_shop")}
          </button>
        </section>
      ) : (
        <section>
          <h1 className="text-center font-bold text-2xl mb-10">
            {t("cartPage.title")}
          </h1>
          <ul className="hidden md:flex md:justify-between items-center text-center font-semibold mb-4">
            <li className="flex flex-row gap-52">
              <li
                className={`w-1/3 ${
                  i18n.language == "ar" ? "text-right mr-6" : "text-left"
                } `}
              >
                {t("cartPage.product")}
              </li>
              <li>{t("cartPage.noteTitle")}</li>
            </li>
            <li className="w-1/12">{t("cartPage.size")}</li>
            <li className="w-1/12">{t("cartPage.color")}</li>
            <li className="w-1/12">{t("cartPage.price")}</li>
            <li className="w-1/12">{t("cartPage.quantity")}</li>
            <li className="w-1/12 text-right">{t("cartPage.subtotal")}</li>
          </ul>
          <hr className="hidden md:block border-b-[1px] border-gray-300 mb-6" />
          {
            <div
              className={`${
                cartLength > 2
                  ? " h-[45vh] overflow-y-scroll scrollbar-thin  scrollbar-track-black scrollbar-track-rounded-lg scrollbar-thumb-gray-950 scrollbar-corner-rounded "
                  : ""
              } `}
            >
              {cartList?.map((product, index) => (
                <div
                  className={`text-center md:text-left md:flex my-3 border-b pb-3 items-center justify-between ${
                    cartLength === index + 1
                      ? "border-black border-b-2"
                      : "border-gray-200"
                  }`}
                  key={index}
                >
                  <div className="w-max mx-auto md:m-0 md:flex md:w-1/3 items-center ">
                    <div className="relative w-max mx-auto md:m-0 md:mb-4 md:mx-4">
                      <img
                        src={addCloudinaryTransformation(product[product.color],'f_auto,q_auto')}
                        alt={`Cart view of ${product.title}`}
                        className="w-[200px] md:w-[80px] md:h-[100px] max-w-screen-xl object-cover object-center rounded-md"
                      />
                      <FontAwesomeIcon
                        icon={faXmark}
                        className="absolute -top-2 -right-2 bg-white p-1 rounded-full hover:shadow-md transition-shadow duration-300 cursor-pointer"
                        onClick={() =>
                          dispatch(removeFromCart(product.product))
                        }
                        aria-label={`Remove ${product.title}`}
                      />
                    </div>
                    <div className="my-4 max-w-[200px] mx-auto md:max-w-full md:m-0 ">
                      <p className="text-sm font-semibold">{product.title}</p>

                      <p className="text-xs text-gray-500 md:text-start capitalize">
                        {product.color === "black"
                          ? t("cartPage.black")
                          : t("cartPage.white")}
                        /
                        {product.fit === "normal"
                          ? t("productPage.normalFit")
                          : t("productPage.oversizeFit")}
                      </p>
                    </div>

                    <div className="    hidden md:block  mx-8 ml-auto ">
                      <textarea
                        name="note"
                        placeholder={t("cartPage.note")}
                        value={product.note}
                        onChange={(e) =>
                          dispatch(updateCart({ index, note: e.target.value }))
                        }
                        rows="1"
                        className="mt-2 md:w-1/12 bg-gray-100 text-gray-800 rounded-md px-2 py-1 border-none outline-none  lg:w-24 xl:w-32   placeholder:text-md placeholder:text-slate-500 placeholder:text-center"
                      ></textarea>
                    </div>
                  </div>

                  <label
                    htmlFor={`size-select-${product.id}`}
                    className="sr-only"
                  >
                    Select size for {product.title}
                  </label>
                  <select
                    id={`size-select-${product.product}`}
                    name="size"
                    className="mt-2 md:w-1/12 bg-gray-100 text-gray-800 rounded-md px-2 py-1 border-none outline-none"
                    value={product.size}
                    onChange={(e) =>
                      dispatch(updateCart({ index, size: e.target.value }))
                    }
                  >
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="2XL">2XL</option>
                    <option
                      value="3XL"
                      className={`${
                        product.category === "Hoodie" ? "hidden" : ""
                      }`}
                    >
                      3XL
                    </option>
                    <option
                      value="4XL"
                      className={`${
                        product.category === "Hoodie" ? "hidden" : ""
                      }`}
                    >
                      4XL
                    </option>
                    <option
                      value="5XL"
                      className={`${
                        product.category === "Hoodie" ? "hidden" : ""
                      }`}
                    >
                      5XL
                    </option>
                  </select>
                  <div className="my-4 md:w-1/12 flex justify-center">
                    <div
                      className={`h-5 w-5 mx-1 rounded-full bg-white border border-gray-300 transition-all duration-300 hover:shadow-md cursor-pointer              
              `}
                      aria-label={`Color option: white for ${product.title}`}
                      onClick={() =>
                        dispatch(updateCart({ index, color: "white" }))
                      }
                    ></div>
                    <div
                      className={`h-5 w-5 mx-1 rounded-full bg-black border border-gray-300 transition-all duration-300 hover:shadow-md cursor-pointer            
              `}
                      aria-label={`Color option: black for ${product.title}`}
                      onClick={() =>
                        dispatch(updateCart({ index, color: "black" }))
                      }
                    ></div>
                  </div>
                  <p className="md:w-1/12 text-center font-medium">
                    {product.price}DH
                  </p>
                  <div className="my-4 md:w-1/12 flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faMinus}
                      size="xs"
                      className="p-1 rounded-sm cursor-pointer"
                      onClick={() =>
                        parseInt(product.quantity - 1) > 0 &&
                        dispatch(
                          updateCart({
                            index,
                            quantity: parseInt(product.quantity - 1),
                          })
                        )
                      }
                      aria-label={`Decrease quantity of ${product.title}`}
                    />
                    <label
                      htmlFor={`quantity-${product.id}`}
                      className="sr-only"
                    >
                      Quantity of {product.title}
                    </label>
                    <input
                      type="number"
                      id={`quantity-${product.id}`}
                      name="quantity"
                      className="w-8 text-center outline-none border-none"
                      min="1"
                      value={product.quantity}
                      onChange={(e) =>
                        e.target.value > 0 &&
                        dispatch(
                          updateCart({
                            index,
                            quantity: parseInt(e.target.value),
                          })
                        )
                      }
                    />
                    <FontAwesomeIcon
                      icon={faPlus}
                      size="xs"
                      className="p-1 rounded-sm cursor-pointer"
                      onClick={() =>
                        dispatch(
                          updateCart({
                            index,
                            quantity: parseInt(product.quantity + 1),
                          })
                        )
                      }
                      aria-label={`Increase quantity of ${product.title}`}
                    />
                  </div>
                  <p className="md:w-1/12 md:text-right font-bold">
                    {calculateSubtotal(
                      cartList[index].price,
                      cartList[index].quantity
                    )}
                    {t("cartPage.unit")}
                  </p>

                  <div className="flex flex-row items-center gap-4 mt-4 sm:max-w-[60%]  mx-auto md:hidden">
                    <textarea
                      name="note"
                      placeholder={t("cartPage.note")}
                      value={product.note}
                      onChange={(e) =>
                        dispatch(updateCart({ index, note: e.target.value }))
                      }
                      rows="1"
                      className="mt-2 md:w-1/12 bg-gray-100 text-gray-800 rounded-md px-2 py-1 border-none outline-none placeholder:text-center   w-full placeholder:text-md placeholder:text-slate-500"
                    ></textarea>
                  </div>
                </div>
              ))}

              {custom.length > 0 && (
                <div>
                  {custom?.map((design, index) => (
                    <div
                      key={index}
                      className="text-center md:text-left md:flex my-3 border-b pb-3 items-center justify-between"
                    >
                      <div className="w-max mx-auto md:m-0 md:flex md:w-1/3 items-center ">
                        <FontAwesomeIcon
                          icon={faXmark}
                          className="  bg-white p-1 rounded-full hover:shadow-md transition-shadow duration-300 cursor-pointer"
                          onClick={() => handleRemoveCustomDesign(index)}
                          aria-label={`Remove Custom Design`}
                        />
                        <div className="relative w-max mx-auto md:m-0 md:mb-4 md:mr-4 flex gap-2 items-center">
                          {design.capturedImages.front ? (
                            <img
                              src={
                                design.capturedImages.front
                                  .fullPreviewImageBase64
                              }
                              alt={`Custom design front preview`}
                              className="w-[200px] md:w-[80px] md:h-[90px] max-w-screen-xl object-cover object-center rounded-md"
                            />
                          ) : (
                            ""
                          )}
                          {design.capturedImages.back ? (
                            <img
                              src={
                                design.capturedImages.back
                                  .fullPreviewImageBase64
                              }
                              alt={`Custom design back preview`}
                              className="w-[200px] md:w-[80px] md:h-[90px] max-w-screen-xl object-cover object-center rounded-md"
                            />
                          ) : (
                            ""
                          )}
                          {design.capturedImages.rightSleeve ? (
                            <img
                              src={
                                design.capturedImages.rightSleeve
                                  .fullPreviewImageBase64
                              }
                              alt={`Custom design right sleeve preview`}
                              className="w-[200px] md:w-[80px] h-[60px] object-cover object-center rounded-md"
                            />
                          ) : (
                            ""
                          )}
                          {design.capturedImages.leftSleeve ? (
                            <img
                              src={
                                design.capturedImages.leftSleeve
                                  .fullPreviewImageBase64
                              }
                              alt={`Custom design left sleeve preview`}
                              className="w-[200px] md:w-[80px] h-[60px] object-cover object-center rounded-md"
                            />
                          ) : (
                            ""
                          )}
                        </div>

                        <div className="my-4 max-w-[200px] mx-auto md:max-w-full md:m-0 ">
                          <p className="text-xs text-gray-500 md:text-start capitalize">
                            {design.color === "black"
                              ? t("cartPage.black")
                              : t("cartPage.white")}
                            {/* {design.fit === "normal" ? t("productPage.normalFit") : t("productPage.oversizeFit")} */}
                          </p>
                        </div>

                        <div className="    hidden md:block  mx-8 ml-auto ">
                          <textarea
                            name="note"
                            placeholder={t("cartPage.note")}
                            value={design.note}
                            onChange={(e) =>
                              dispatch(
                                updateCart({ index, note: e.target.value })
                              )
                            }
                            rows="1"
                            className="mt-2 md:w-1/12 bg-gray-100 text-gray-800 rounded-md px-2 py-1 border-none outline-none  lg:w-24 xl:w-32   placeholder:text-md placeholder:text-slate-500 placeholder:text-center"
                          ></textarea>
                        </div>
                      </div>
                      <label htmlFor={`size-select-`} className="sr-only">
                        Select size for {design.title}
                      </label>
                      <select
                        id={`size-select-`}
                        name="size"
                        className="mt-2 md:w-1/12 bg-gray-100 text-gray-800 rounded-md px-2 py-1 border-none outline-none"
                        value={design.size}
                        onChange={(e) =>
                          handleSizeChangeCustom(index, e.target.value)
                        }
                      >
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                        <option value="2XL">2XL</option>
                        <option value="3XL">3XL</option>
                        <option value="4XL">4XL</option>
                        <option value="5XL">5XL</option>
                      </select>
                      <div className="my-4 md:w-1/12 flex justify-center">
                        <div
                          className={`h-5 w-5 mx-1 rounded-full bg-${design.color} border border-gray-300 transition-all duration-300`}
                          aria-label={`Color option: white for ${design.title}`}
                        ></div>
                      </div>
                      <p className="md:w-1/12 text-center font-medium">
                        {design.totalPrice}
                        {t("cartPage.unit")}
                      </p>
                      <div className="my-4 md:w-1/12 flex items-center justify-center">
                        <FontAwesomeIcon
                          icon={faMinus}
                          size="xs"
                          className="p-1 rounded-sm cursor-pointer"
                          onClick={() => handleDecrementCustom(index)}
                          aria-label={`Decrease quantity of ${index + 1}`}
                        />
                        <label htmlFor={`quantity-`} className="sr-only">
                          Quantity of {design.title}
                        </label>
                        <input
                          type="number"
                          id={`quantity-`}
                          name="quantity"
                          className="w-8 text-center outline-none border-none"
                          min="1"
                          value={design.quantity || 1}
                          onChange={(e) =>
                            handleQuantityChangeCustom(
                              index,
                              parseInt(e.target.value, 10)
                            )
                          }
                        />
                        <FontAwesomeIcon
                          icon={faPlus}
                          size="xs"
                          className="p-1 rounded-sm cursor-pointer"
                          onClick={() => handleIncrementCustom(index)}
                          aria-label={`Increase quantity of ${index + 1}`}
                        />
                      </div>
                      <p className="md:w-1/12 md:text-right font-bold">
                        {calculateSubtotal(design.totalPrice, design.quantity)}
                        {t("cartPage.unit")}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          }
          <div className="flex flex-col-reverse md:flex-row justify-between items-center">
            <div className="md:flex w-full justify-between items-center grow md:mr-5">
              <button
                onClick={onShopClick}
                className="block w-full text-center md:w-max bg-white my-2 text-black px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition-all duration-300 md:mr-3"
                aria-label={t("cartPage.back_to_shop")}
              >
                <FontAwesomeIcon
                  icon={faArrowLeft}
                  className={`${
                    i18n.language == "ar" ? "rotate-180 ml-2" : "mr-2"
                  } `}
                />
                {t("cartPage.back_to_shop")}
              </button>
              <div className="md:flex items-center">
                <button
                  className={`w-full selection md:w-max bg-white my-2 text-black px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition-all duration-300 ${
                    i18n.language == "ar" ? " md:ml-3" : " md:mr-3"
                  }`}
                  onClick={() => {
                    dispatch(clearCart());
                  }}
                  aria-label={t("cartPage.emptyCart")}
                >
                  {t("cartPage.emptyCart")}
                </button>
                <button
                  onClick={handleShippingClick}
                  className="w-full  text-center md:w-max bg-black text-white px-4 py-2 rounded-md hover:bg-white hover:text-black border border-black transition-all duration-300"
                  aria-label={t("cartPage.shipping")}
                >
                  {t("cartPage.shipping")}
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    className={`${
                      i18n.language == "ar" ? "rotate-180 mr-2" : "ml-2"
                    } `}
                  />
                </button>
              </div>
            </div>
            <div className="mb-3 text-center md:w-[150px] md:text-right text-nowrap">
              <span
                className={` font-normal" ${
                  i18n.language == "ar" ? "mr-2" : "ml-2"
                } `}
              >
                {t("cartPage.total")} :
              </span>
              <span
                className={`text-xl font-bold " ${
                  i18n.language == "ar" ? "" : "ml-2"
                } `}
              >
                {totalOrderPrice}
                <span className="text-xs"> {t("cartPage.unit")}</span>
              </span>
                        
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default CartShow;
