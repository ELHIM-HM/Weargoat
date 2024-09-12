import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import Selector from "./Selector";
import { useDispatch, useSelector } from "react-redux";
import {
  addToTotalPrice,
  clearCart,
  setCart,
  setUserData,
} from "../../../Admin/api/cart/cartSlice";
import { useGetCartListQuery } from "../../../Admin/api/usersApiSlice";
import { useCreateOrderMutation } from "../../../Admin/api/orders/ordersApiSlice";
import Spinner from "../../GeneralComponents/Spinner";
import uploadImageToCloudinary from "../../GeneralComponents/UploadImage";
import NProgress from "nprogress";
import { addLoadedPage } from "../../../Admin/api/loadingSlice";

const Shipping = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { cartList, totalOrderPrice, cartLength, userId, custom } = useSelector(
    (state) => state.cartList
  );
  const { preLoadedPages } = useSelector((state) => state.loading);
  const [errors, setErrors] = useState({});
  const [selectedCityInfo, setSelectedCityInfo] = useState(null);

  const [formData, setFormData] = useState({
    userName: "",
    phoneNumber: "",
    email: "",
    postalCode: "",
    city: "",
    address: "",
    gender: "",
  });

  const { data, isLoading } = useGetCartListQuery(userId, {
    skip: cartLength > 0,
  });
  const [createOrder] = useCreateOrderMutation();

  const [isLoadingOrder, setIsLoadingOrder] = useState(false);

  useEffect(() => {
    if (data) {
      dispatch(setCart(data));
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.userName)
      newErrors.userName = t("shippingPage.errors.enterUserName");
    if (!formData.phoneNumber)
      newErrors.phoneNumber = t("shippingPage.errors.enterPhoneNumber");
    else if (!/^\d+$/.test(formData.phoneNumber))
      newErrors.phoneNumber = t("shippingPage.errors.phoneNumberNumeric");
    else if (formData.phoneNumber.length < 10)
      newErrors.phoneNumber = t("shippingPage.errors.phoneNumberValid");
    if (!formData.address)
      newErrors.address = t("shippingPage.errors.addressRequired");
    if (!formData.gender)
      newErrors.gender = t("shippingPage.errors.selectGender");

    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      const userData = { ...formData, city: selectedCityInfo.name };
      dispatch(
        addToTotalPrice(totalOrderPrice + selectedCityInfo.deliveredPrice)
      );
      dispatch(setUserData(userData));

      const processImagesAndUpload = async (data) => {
        const uploadedData = {
          title: data.title,
          category: data.category,
          color: data.color,
          size: data.size,
          quantity: data.quantity,
          totalPrice: data.totalPrice,
          designs: {},
          capturedImages: {},
        };

        console.log("custom designs", data.designs);
        console.log("custom cuptures", data.capturedImages);

        // Handle the designs
        for (const position in data.designs) {
          const base64Data = data.designs[position].image;
          const imageUrl = await uploadImageToCloudinary(base64Data);
          if (imageUrl) {
            uploadedData.designs[position] = { imageUrl };
          }
        }

        // Handle the capturedImages
        for (const position in data.capturedImages) {
          const base64Data =
            data.capturedImages[position].fullPreviewImageBase64;
          const imageUrl = await uploadImageToCloudinary(base64Data);
          if (imageUrl) {
            uploadedData.capturedImages[position] = {
              imageUrl,
              cmWidth: data.capturedImages[position].dimensions.cmWidth,
              cmHeight: data.capturedImages[position].dimensions.cmHeight,
            };
          }
        }

        return uploadedData;
      };

      try {
        setIsLoadingOrder(true);
        const customs = await Promise.all(
          custom.map(async (cust) => {
            return await processImagesAndUpload(cust);
          })
        );

        const id = userId ? userId : "66cd7c59f763e00d2591f820";

        const data = await createOrder({
          cartList,
          customs: customs || [],
          userData,
          totalOrderPrice: totalOrderPrice + selectedCityInfo.deliveredPrice,
          userId: id,
        }).unwrap();

        if (preLoadedPages["/bill"]) {
          navigate("/bill");
          return;
        }

        NProgress.start();
        await import("../../Bill/Bill");
        dispatch(addLoadedPage("/bill"));
        NProgress.done();

        navigate("/bill", {
          state: {
            orderId: data.id,
            orderDate: data.date,
            cartList,
            userData,
            custom,
            shippingPrice: selectedCityInfo.deliveredPrice,
            totalOrderPrice: totalOrderPrice + selectedCityInfo.deliveredPrice,
          },
        });

        dispatch(clearCart());
      } catch (err) {
        console.error("err : ", err.message);
      }
      setIsLoadingOrder(false);
    }
  };

  const calculateSubtotal = (price, quantity) => {
    const subTotal = Math.floor(price * quantity);
    return subTotal;
  };

  let totalPrice = 0;
  const handleTotalPrice = () => {
    let total = 0;
    for (let i = 0; i < cartLength; i++) {
      total += calculateSubtotal(cartList[i]?.quantity, cartList[i]?.price);
    }

    for (let i = 0; i < custom.length; i++) {
      total += calculateSubtotal(custom[i].quantity, custom[i].totalPrice);
    }

    totalPrice = total;
  };

  if (data && !isLoading) {
    handleTotalPrice();
    dispatch(addToTotalPrice(totalPrice));
  }

  return (
    <main className="mt-[100px]">
      <h1 className="text-center font-bold text-3xl mb-10">
        {t("shippingPage.shipping.title")}
      </h1>
      <section className="md:flex container w-[80%] mx-auto">
        <div className="mb-2 md:mb-0 md:w-3/5 ">
          <div>
            <div className="md:flex gap-x-5 items-center">
              <div className="w-full">
                <label htmlFor="" className="block text-l font-medium">
                  {t("shippingPage.shipping.userName")}:
                </label>
                <input
                  type="text"
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  placeholder={t("shippingPage.shipping.userNamePlaceholder")}
                  className="py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
                />
                {errors.userName && formData.userName.length === 0 ? (
                  <p className="text-red-500 text-sm mb-1.5">
                    {errors.userName}
                  </p>
                ) : (
                  <div className="h-6"></div>
                )}
              </div>
              <div className="w-full">
                <label htmlFor="" className="block text-l font-medium">
                  {t("shippingPage.shipping.phoneNumber")}:
                </label>
                <input
                  type="number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder={t(
                    "shippingPage.shipping.phoneNumberPlaceholder"
                  )}
                  className={`py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 `}
                />
                {errors.phoneNumber && formData.phoneNumber.length < 10 ? (
                  <p className="text-red-500 text-sm mb-1.5">
                    {errors.phoneNumber}
                  </p>
                ) : (
                  <div className="h-6"></div>
                )}
              </div>
            </div>

            <div className="md:flex gap-x-5 items-center">
              <div className="w-full ">
                <label htmlFor="" className="block text-md font-medium ">
                  {t("shippingPage.shipping.email")}:
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("shippingPage.shipping.emailPlaceholder")}
                  className="py-1 h-9 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
                />
                <div className="h-4"></div>
              </div>
              <div className="w-full">
                <label htmlFor="" className="block text-l font-medium w-full">
                  {t("shippingPage.shipping.postalCode")}:
                </label>
                <input
                  type="number"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder={t("shippingPage.shipping.postalCodePlaceholder")}
                  className="py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
                />
                <div className="h-4"></div>
              </div>
            </div>

            {/* Gender Selection */}
            <div className="md:flex gap-x-5 items-center">
              <div className="w-full">
                <label htmlFor="" className="w-full block text-lg font-medium ">
                  {t("shippingPage.shipping.city")}:
                </label>
                <div className="w-full md:flex justify-between items-center">
                  <Selector setSelectedCityInfo={setSelectedCityInfo} />
                </div>
              </div>
              <div className="w-full">
                <fieldset>
                  <legend className="block text-l font-medium mb-2">
                    {t("shippingPage.shipping.gender")}:
                  </legend>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="male"
                        name="gender"
                        value="male"
                        checked={formData.gender === "male"}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            gender: "male",
                          })
                        }
                        className={`accent-black mx-1 `}
                      />
                      <label htmlFor="male">
                        {t("shippingPage.shipping.male")}
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="female"
                        name="gender"
                        value="female"
                        checked={formData.gender === "female"}
                        onChange={() =>
                          setFormData({
                            ...formData,
                            gender: "female",
                          })
                        }
                        className="mx-1 accent-black"
                      />
                      <label htmlFor="female">
                        {t("shippingPage.shipping.female")}
                      </label>
                    </div>
                  </div>
                </fieldset>
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="" className="block text-xl font-medium mt-3">
                {t("shippingPage.shipping.address")}:
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                id=""
                rows="5"
                className="py-1 px-2 border rounded-sm border-black mt-2  placeholder:text-md placeholder:text-slate-500 w-full "
              ></textarea>
              {errors.address && formData.address.length === 0 && (
                <p className="text-red-500 text-sm mb-1.5">{errors.address}</p>
              )}
            </div>
          </div>
          <div
            className={`md:flex justify-between items-center border-t-[1px] pt-4 border-black w-full ${
              i18n.language == "ar" ? " md:ml-5 " : " md:mr-5 "
            }`}
          >
            <Link
              to="/cart"
              className={`block w-full text-center md:w-max bg-white my-2 text-black px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition-all duration-300 ${
                i18n.language == "ar" ? " md:ml-3" : " md:mr-3"
              }`}
              aria-label={t("shippingPage.shipping.backToCart")}
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                className={`${
                  i18n.language == "ar" ? "rotate-180 ml-2" : "mr-2"
                } `}
              />
              {t("shippingPage.shipping.backToCart")}
            </Link>
            <button
              onClick={() => handleSubmit()}
              className="w-full md:w-max bg-black text-white px-4 py-2 rounded-md hover:bg-white hover:text-black border border-black transition-all duration-300"
              aria-label={t("shippingPage.shipping.submitOrder")}
            >
              {t("shippingPage.shipping.submitOrder")}
              <FontAwesomeIcon
                icon={faPaperPlane}
                className={`" ${i18n.language == "ar" ? "mr-2" : "ml-2"} `}
              />
            </button>
          </div>
        </div>
        <div
          className={`md:w-2/5 bg-slate-200 py-6 h-max px-4 ${
            i18n.language == "ar" ? " md:mr-7" : " md:ml-7"
          }`}
        >
          <h3 className="text-2xl font-bold">
            {t("shippingPage.shipping.summary")}
          </h3>
          <div className="flex justify-between items-center mt-3 font-medium text-md pb-4 border-b-[1px] border-black border-solid">
            <p>{t("shippingPage.shipping.totalItems")}</p>
            <p>{t("shippingPage.shipping.totalPrice")}</p>
          </div>
          <div
            className={`${
              cartList?.length > 2
                ? " sm:h-[45vh] sm:overflow-y-scroll sm:scrollbar-thin"
                : ""
            } `}
          >
            {isLoadingOrder ? (
              <Spinner />
            ) : (
              cartList?.map((cart, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between ${
                    2 == 2
                      ? "border-b-2  border-slate-300"
                      : "border-b-[1px]  border-slate-300"
                  }  py-2 border-solid`}
                >
                  <div className="flex items-center ">
                    <img
                      src={cart[cart.color]}
                      alt={`view of ${cart.title}`}
                      className="w-20 h-24 object-cover object-center rounded-sm"
                    />
                    <div className="mx-2  capitalize">
                      <p>{cart.title}</p>
                      <p className="text-sm font-medium capitalize">
                        {cart.color === "black"
                          ? t("cartPage.black")
                          : t("cartPage.white")}
                      </p>
                      <p className="text-xs font-bold">
                        {cart.size} x {cart.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="text-md font-semibold">
                    {calculateSubtotal(cart.price, cart.quantity)}Dh
                  </p>
                </div>
              ))
            )}
            {isLoadingOrder
              ? ""
              : custom?.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between ${
                      2 == 2
                        ? "border-b-2 border-slate-300"
                        : "border-b-[1px] border-slate-300"
                    } py-2 border-solid`}
                  >
                    <div className="flex items-center ">
                      <img
                        src={
                          (item.capturedImages.front &&
                            item.capturedImages.front.fullPreviewImageBase64) ||
                          (item.capturedImages.back &&
                            item.capturedImages.back?.fullPreviewImageBase64) ||
                          (item.capturedImages.rightSleeve &&
                            item.capturedImages.rightSleeve
                              ?.fullPreviewImageBase64) ||
                          (item.capturedImages.leftSleeve &&
                            item.capturedImages.leftSleeve
                              ?.fullPreviewImageBase64)
                        }
                        alt="view of custom design"
                        className="w-20 h-24 object-cover object-center rounded-sm"
                      />
                      <div className="ml-2 ">
                        <p className="text-sm font-medium capitalize">
                          {item.color}
                        </p>
                        <p className="text-xs font-bold">
                          {item.size} x {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="text-md font-semibold">
                      {item.totalPrice}
                      {t("cartPage.unit")}
                    </p>
                  </div>
                ))}
          </div>

          <div className="text-sm font-normal -tracking-tighter my-4 flex justify-between items-center border-b-2 pb-3 border-black">
            <p>
              {t("shippingPage.shipping.deliveryCost")}{" "}
              {selectedCityInfo ? selectedCityInfo.name : ""}
            </p>
            <p>
              +{selectedCityInfo ? selectedCityInfo.deliveredPrice : 0.0}{" "}
              {t("cartPage.unit")}
            </p>
          </div>
          <div className="text-xl font-bold -tracking-tighter flex justify-between items-center">
            <p>{t("shippingPage.shipping.totalPrice")}</p>
            <p>
              {totalOrderPrice +
                (selectedCityInfo ? selectedCityInfo.deliveredPrice : 0.0)}{" "}
              {t("cartPage.unit")}
            </p>
          </div>
        </div>
      </section>
    </main>
    // <main className="mt-[100px]">
    //   <h1 className="text-center font-bold text-3xl mb-10">
    //     {t("shippingPage.shipping.title")}
    //   </h1>
    //   <section className="md:flex container w-[80%] mx-auto">
    //     <div className="mb-2 md:mb-0 md:w-3/5 ">
    //       <div>
    //         <div className="md:flex gap-x-5 items-center">
    //           <div className="w-full">
    //             <label htmlFor="" className="block text-l font-medium">
    //               {t("shippingPage.shipping.userName")}:
    //             </label>
    //             <input
    //               type="text"
    //               name="userName"
    //               value={formData.userName}
    //               onChange={handleChange}
    //               placeholder={t("shippingPage.shipping.userNamePlaceholder")}
    //               className="py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
    //             />
    //             {errors.userName && formData.userName.length === 0 ? (
    //               <p className="text-red-500 text-sm mb-1.5">
    //                 {errors.userName}
    //               </p>
    //             ) : (
    //               <div className="h-6"></div>
    //             )}
    //           </div>
    //           <div className="w-full">
    //             <label htmlFor="" className="block text-l font-medium">
    //               {t("shippingPage.shipping.phoneNumber")}:
    //             </label>
    //             <input
    //               type="number"
    //               name="phoneNumber"
    //               value={formData.phoneNumber}
    //               onChange={handleChange}
    //               placeholder={t(
    //                 "shippingPage.shipping.phoneNumberPlaceholder"
    //               )}
    //               className={`py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 `}
    //             />
    //             {errors.phoneNumber && formData.phoneNumber.length < 10 ? (
    //               <p className="text-red-500 text-sm mb-1.5">
    //                 {errors.phoneNumber}
    //               </p>
    //             ) : (
    //               <div className="h-6"></div>
    //             )}
    //           </div>
    //         </div>
    //         {/* Gender Selection */}
    //         <div className="mb-4">
    //           <fieldset>
    //             <legend className="block text-l font-medium mb-2">
    //               {t("shippingPage.shipping.gender")}:
    //             </legend>
    //             <div className="flex items-center space-x-4">
    //               <div className="flex items-center">
    //                 <input
    //                   type="radio"
    //                   id="male"
    //                   name="gender"
    //                   value="male"
    //                   checked={formData.gender === "male"}
    //                   onChange={() =>
    //                     setFormData({
    //                       ...formData,
    //                       gender: "male",
    //                     })
    //                   }
    //                   className="mr-2 accent-black"
    //                 />
    //                 <label htmlFor="male">
    //                   {t("shippingPage.shipping.male")}
    //                 </label>
    //               </div>
    //               <div className="flex items-center">
    //                 <input
    //                   type="radio"
    //                   id="female"
    //                   name="gender"
    //                   value="female"
    //                   checked={formData.gender === "female"}
    //                   onChange={() =>
    //                     setFormData({
    //                       ...formData,
    //                       gender: "female",
    //                     })
    //                   }
    //                   className="mr-2 accent-black"
    //                 />
    //                 <label htmlFor="female">
    //                   {t("shippingPage.shipping.female")}
    //                 </label>
    //               </div>
    //             </div>
    //           </fieldset>
    //           {errors.gender && (
    //             <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
    //           )}
    //         </div>
    //         <div className=" ">
    //           <label htmlFor="" className="block text-md font-medium">
    //             {t("shippingPage.shipping.email")}:
    //           </label>
    //           <input
    //             type="email"
    //             name="email"
    //             value={formData.email}
    //             onChange={handleChange}
    //             placeholder={t("shippingPage.shipping.emailPlaceholder")}
    //             className="py-1 h-9 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
    //           />
    //           <div className="h-4"></div>
    //         </div>
    //         <div>
    //           <label htmlFor="" className="block text-l font-medium">
    //             {t("shippingPage.shipping.postalCode")}:
    //           </label>
    //           <input
    //             type="number"
    //             name="postalCode"
    //             value={formData.postalCode}
    //             onChange={handleChange}
    //             placeholder={t("shippingPage.shipping.postalCodePlaceholder")}
    //             className="py-1 h-10 px-2 border rounded-sm border-black mt-2  w-full placeholder:text-md placeholder:text-slate-500 "
    //           />
    //           <div className="h-4"></div>
    //         </div>
    //         <div>
    //           <label htmlFor="" className="block text-lg font-medium mt-3 w-16">
    //             City :{" "}
    //           </label>
    //           <div className="w-full md:flex justify-between items-center">
    //             <Selector setSelectedCityInfo={setSelectedCityInfo} />
    //           </div>
    //         </div>
    //         <div>
    //           <label htmlFor="" className="block text-xl font-medium mt-3">
    //             {t("shippingPage.shipping.address")}:
    //           </label>
    //           <textarea
    //             name="address"
    //             value={formData.address}
    //             onChange={handleChange}
    //             id=""
    //             rows="5"
    //             className="py-1 px-2 border rounded-sm border-black mt-2  placeholder:text-md placeholder:text-slate-500 w-full "
    //           ></textarea>
    //           {errors.address && formData.address.length === 0 && (
    //             <p className="text-red-500 text-sm mb-1.5">{errors.address}</p>
    //           )}
    //         </div>
    //       </div>
    //       <div
    //         className={`md:flex justify-between items-center border-t-[1px] pt-4 border-black w-full ${
    //           i18n.language == "ar" ? " md:ml-5 " : " md:mr-5 "
    //         }`}
    //       >
    //         <Link
    //           to="/cart"
    //           className={`block w-full text-center md:w-max bg-white my-2 text-black px-4 py-2 rounded-md border border-black hover:bg-black hover:text-white transition-all duration-300 ${
    //             i18n.language == "ar" ? " md:ml-3" : " md:mr-3"
    //           }`}
    //           aria-label={t("shippingPage.shipping.backToCart")}
    //         >
    //           <FontAwesomeIcon
    //             icon={faArrowLeft}
    //             className={`${
    //               i18n.language == "ar" ? "rotate-180 ml-2" : "mr-2"
    //             } `}
    //           />
    //           {t("shippingPage.shipping.backToCart")}
    //         </Link>
    //         <button
    //           onClick={() => handleSubmit()}
    //           className="w-full md:w-max bg-black text-white px-4 py-2 rounded-md hover:bg-white hover:text-black border border-black transition-all duration-300"
    //           aria-label={t("shippingPage.shipping.submitOrder")}
    //         >
    //           {t("shippingPage.shipping.submitOrder")}
    //           <FontAwesomeIcon
    //             icon={faPaperPlane}
    //             className={`" ${i18n.language == "ar" ? "mr-2" : "ml-2"} `}
    //           />
    //         </button>
    //       </div>
    //     </div>
    //     <div
    //       className={`md:w-2/5 bg-slate-200 py-6 h-max px-4 ${
    //         i18n.language == "ar" ? " md:mr-7" : " md:ml-7"
    //       }`}
    //     >
    //       <h3 className="text-2xl font-bold">
    //         {t("shippingPage.shipping.summary")}
    //       </h3>
    //       <div className="flex justify-between items-center mt-3 font-medium text-md pb-4 border-b-[1px] border-black border-solid">
    //         <p>{t("shippingPage.shipping.totalItems")}</p>
    //         <p>{t("shippingPage.shipping.totalPrice")}</p>
    //       </div>
    //       <div
    //         className={`${
    //           cartList?.length > 2
    //             ? " sm:h-[45vh] sm:overflow-y-scroll sm:scrollbar-thin"
    //             : ""
    //         } `}
    //       >
    //         {isLoadingOrder ? (
    //           <Spinner />
    //         ) : (
    //           cartList?.map((cart, index) => (
    //             <div
    //               key={index}
    //               className={`flex items-center justify-between ${
    //                 2 == 2
    //                   ? "border-b-2  border-slate-300"
    //                   : "border-b-[1px]  border-slate-300"
    //               }  py-2 border-solid`}
    //             >
    //               <div className="flex items-center ">
    //                 <img
    //                   src={cart[cart.color]}
    //                   alt={`view of ${cart.title}`}
    //                   className="w-20 h-24 object-cover object-center rounded-sm"
    //                 />
    //                 <div className="ml-2 ">
    //                   <p>{cart.title}</p>
    //                   <p className="text-sm font-medium">{cart.color}</p>
    //                   <p className="text-xs font-bold">
    //                     {cart.size} x {cart.quantity}
    //                   </p>
    //                 </div>
    //               </div>
    //               <p className="text-md font-semibold">
    //                 {calculateSubtotal(cart.price, cart.quantity)}Dh
    //               </p>
    //             </div>
    //           ))
    //         )}
    //         {isLoadingOrder ? (
    //           <Spinner />
    //         ) : (
    //           custom?.map((item, index) => (
    //             <div
    //               key={index}
    //               className={`flex items-center justify-between ${
    //                 2 == 2
    //                   ? "border-b-2 border-slate-300"
    //                   : "border-b-[1px] border-slate-300"
    //               } py-2 border-solid`}
    //             >
    //               <div className="flex items-center ">
    //                 <img
    //                   src={
    //                     (item.capturedImages.front &&
    //                       item.capturedImages.front.fullPreviewImageBase64) ||
    //                     (item.capturedImages.back &&
    //                       item.capturedImages.back?.fullPreviewImageBase64) ||
    //                     (item.capturedImages.rightSleeve &&
    //                       item.capturedImages.rightSleeve
    //                         ?.fullPreviewImageBase64) ||
    //                     (item.capturedImages.leftSleeve &&
    //                       item.capturedImages.leftSleeve
    //                         ?.fullPreviewImageBase64)
    //                   }
    //                   alt="view of custom design"
    //                   className="w-20 h-24 object-cover object-center rounded-sm"
    //                 />
    //                 <div className="ml-2 ">
    //                   <p className="text-sm font-medium">{item.color}</p>
    //                   <p className="text-xs font-bold">
    //                     {item.size} x {item.quantity}
    //                   </p>
    //                 </div>
    //               </div>
    //               <p className="text-md font-semibold">
    //                 {item.totalPrice}
    //                 {/* {t("cartPage.unit")} */}
    //               </p>
    //             </div>
    //           ))
    //         )}
    //       </div>

    //       <div className="text-sm font-normal -tracking-tighter my-4 flex justify-between items-center border-b-2 pb-3 border-black">
    //         <p>
    //           {t("shippingPage.shipping.deliveryCost")}{" "}
    //           {selectedCityInfo ? selectedCityInfo.name : ""}
    //         </p>
    //         <p>
    //           +{selectedCityInfo ? selectedCityInfo.deliveredPrice : 0.0}{" "}
    //           {t("cartPage.unit")}
    //         </p>
    //       </div>
    //       <div className="text-xl font-bold -tracking-tighter flex justify-between items-center">
    //         <p>{t("shippingPage.shipping.totalPrice")}</p>
    //         <p>
    //           {totalOrderPrice +
    //             (selectedCityInfo ? selectedCityInfo.deliveredPrice : 0.0)}{" "}
    //           {t("cartPage.unit")}
    //         </p>
    //       </div>
    //     </div>
    //   </section>
    // </main>
  );
};

export default Shipping;
