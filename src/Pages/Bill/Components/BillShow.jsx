import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHandshake,
  faAddressCard,
  faPhone,
  faEnvelope,
  faLocationCrosshairs,
  faMap,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";

import { useLocation } from "react-router-dom";

const BillShow = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const {
    orderId,
    orderDate,
    cartList,
    userData,
    totalOrderPrice,
    custom,
    shippingPrice,
  } = location.state || {};

  const order = {
    orderId: orderId,
    createdOrderDate: orderDate,
    cartList: cartList,
    userData: userData,
    totalOrderPrice: totalOrderPrice,
    custom: custom,
  };

  return (
    <main className="pt-6 container w-[95%] mx-auto mt-[100px] text-center">
      <section>
        <h2 className="text-4xl font-bold text-wrap break-all ">
          {t("billPage.marhba")} <span>{order.userData.userName}</span>
        </h2>
        <FontAwesomeIcon icon={faHandshake} className="mr-2 text-5xl mt-4" />
        <p className="text-md font-medium">{t("billPage.contactSoon")}</p>
      </section>

      <section className="md:w-3/4 mx-auto" aria-labelledby="">
        <ul
          className="md:flex items-center justify-between my-4"
          role="list"
          aria-labelledby=""
        >
          <li
            className={`mb-2  flex sm:block  items-center justify-between ${
              i18n.language == "ar" ? "text-right" : "text-left"
            }`}
          >
            <p className="font-semibold text-lg">{t("billPage.orderNumber")}</p>
            <p
              className={`text-slate-500 font-bold ${
                i18n.language == "ar" ? "sm:text-left" : "sm:text-right"
              }`}
            >
              {order.orderId}
            </p>
          </li>
          <li
            className={`mb-2  flex sm:block items-center justify-between ${
              i18n.language == "ar" ? "text-right" : "text-left"
            }`}
          >
            <p className="font-semibold text-lg">{t("billPage.date")}</p>
            <p
              className={`text-slate-500 font-bold ${
                i18n.language == "ar" ? "sm:text-left" : "sm:text-right"
              }`}
            >
              {new Date(order.createdOrderDate).toLocaleDateString()}
            </p>
          </li>
          <li
            className={`mb-2  flex sm:block items-center justify-between ${
              i18n.language == "ar" ? "text-right" : "text-left"
            }`}
          >
            <p className="font-semibold text-lg">{t("billPage.total")}</p>
            <p
              className={`text-slate-500 font-bold ${
                i18n.language == "ar" ? "sm:text-left" : "sm:text-right"
              }`}
            >
              {order.totalOrderPrice} {t("cartPage.unit")}
            </p>
          </li>
          <li
            className={`mb-2  flex sm:block items-center justify-between ${
              i18n.language == "ar" ? "text-right" : "text-left"
            }`}
          >
            <p className="font-semibold text-lg">
              {t("billPage.paymentMethod")}
            </p>
            <p
              className={`text-slate-500 font-bold ${
                i18n.language == "ar" ? "sm:text-left" : "sm:text-right"
              }`}
            >
              {t("billPage.cashOnDelivery")}
            </p>
          </li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-5">
          {t("billPage.orderDetails")}
        </h3>

        <div className="border-[1px] border-slate-500 border-solid rounded-sm">
          <div className="overflow-auto h-[40%]" aria-labelledby="order-items">
            {order?.cartList?.map((cart, index) => (
              <div key={index}>
                <div className="flex justify-between items-center border-b-[1px] border-solid border-slate-500 px-4 py-4">
                  <p className="text-left text-md">
                    {cart.title} x <span>{cart.quantity}</span>
                  </p>
                  <p>
                    {Math.floor(cart.price * cart.quantity)}{" "}
                    {t("cartPage.unit")}
                  </p>
                </div>
              </div>
            ))}
            {order?.custom?.map((cust, index) => (
              <div key={index}>
                <div className="flex justify-between items-center border-b-[1px] border-solid border-slate-500 px-4 py-4">
                  <p className="text-left text-md">
                    {cust.title} x <span>{cust.quantity}</span>
                  </p>
                  <p>
                    {Math.floor(cust.totalPrice * cust.quantity)}{" "}
                    {t("cartPage.unit")}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center px-4 py-2 ">
            <p className="text-lg font-base">{t("cartPage.shipping")}</p>
            <p className="text-lg font-base">
              {shippingPrice} {t("cartPage.unit")}
            </p>
          </div>
          <div className="flex justify-between items-center px-4 py-6 bg-gray-100">
            <p className="text-lg font-bold">{t("billPage.totalPrice")}</p>
            <p className="text-lg font-bold">
              {order.totalOrderPrice} {t("cartPage.unit")}
            </p>
          </div>
        </div>
      </section>
      <section className="mt-6 md:w-3/4 mx-auto">
        <h3 className="text-lg font-medium" id="billing-address">
          {t("billPage.billingAddress")}
        </h3>
        <ul
          className={`flex flex-col md:flex-row justify-between my-2 flex-wrap `}
          role="list"
          aria-labelledby="billing-address-details"
        >
          <li className="flex items-center mb-2 text-nowrap  ">
            <FontAwesomeIcon icon={faAddressCard} className="mx-2 text-xl" />
            <p>
              {t("billPage.name")}: {order.userData.userName}
            </p>
          </li>
          <li className="flex items-center mb-2 text-nowrap">
            <FontAwesomeIcon icon={faPhone} className="mx-2 text-xl" />
            <p>
              {t("billPage.phone")}: {order.userData.phoneNumber}
            </p>
          </li>
          {order.userData.email && (
            <li className="flex items-center mb-2 text-nowrap">
              <FontAwesomeIcon icon={faEnvelope} className="mx-2 text-xl" />
              <p>
                {t("billPage.email")}: {order.userData.email}
              </p>
            </li>
          )}
          <li className="flex items-center mb-2 text-wrap break-all  md:text-nowrap ">
            <FontAwesomeIcon
              icon={faLocationCrosshairs}
              className="mx-2 text-xl"
            />
            <p>
              {t("billPage.address")}: {order.userData.address}
            </p>
          </li>
        </ul>
      </section>
    </main>
  );
};

export default BillShow;
