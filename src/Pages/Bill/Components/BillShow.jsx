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
  const { t } = useTranslation();
  const location = useLocation();
  const { orderId, orderDate, cartList, userData, totalOrderPrice, custom } =
    location.state || {};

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
        <h2 className="text-4xl font-bold ">
        {t("billPage.contactSoon")}  <span>{order.userData.userName}</span>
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
          <li className="text-left mb-2">
            <p className="font-semibold text-lg">{t("billPage.orderNumber")}</p>
            <p className="text-slate-500 font-bold">{order.orderId}</p>
          </li>
          <li className="text-left mb-2">
            <p className="font-semibold text-lg">{t("billPage.date")}</p>
            <p className="text-slate-500 font-bold">
              {new Date(order.createdOrderDate).toLocaleDateString()}
            </p>
          </li>
          <li className="text-left mb-2">
            <p className="font-semibold text-lg">{t("billPage.total")}</p>
            <p className="text-slate-500 font-bold">
              {order.totalOrderPrice} {t("cartPage.unit")}
            </p>
          </li>
          <li className="text-left mb-2">
            <p className="font-semibold text-lg">
              {t("billPage.paymentMethod")}
            </p>
            <p className="text-slate-500 font-bold">
              {t("billPage.cashOnDelivery")}
            </p>
          </li>
        </ul>

        <h3 className="text-lg font-medium mb-2 mt-10">
        {t("billPage.orderDetails")}</h3>
        <div className="border-[1px] border-slate-500 border-solid rounded-sm">
          
          <div className="overflow-auto h-[40%]" aria-labelledby="order-items">
            {order?.cartList?.map((cart, index) => (
              <div key={index}>
                <div className="flex justify-between items-center border-b-[1px] border-solid border-slate-500 px-4 py-4">
                  <p className="text-left text-md">
                    {cart.title} x <span>{cart.quantity}</span>
                  </p>
                  <p>{Math.floor(cart.price * cart.quantity)} {t("cartPage.unit")}</p>
                </div>
              </div>
            ))}
            {order?.custom?.map((cust, index) => (
              <div key={index}>
                <div className="flex justify-between items-center border-b-[1px] border-solid border-slate-500 px-4 py-4">
                  <p className="text-left text-md">
                    {cust.title} x <span>{cust.quantity}</span>
                  </p>
                  <p>{Math.floor(cust.totalPrice * cust.quantity)} {t("cartPage.unit")}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center px-4 py-6">
            <p className="text-lg font-bold">{t("billPage.totalPrice")}</p>
            <p className="text-lg font-bold">{order.totalOrderPrice} {t("cartPage.unit")}</p>
          </div>
        </div>
      </section>
      <section className="mt-6 md:w-3/4 mx-auto">
        <h2 className="text-3xl font-bold" id="billing-address">
          {t("billPage.billingAddress")}
        </h2>
        <ul
          className="flex flex-col my-4"
          role="list"
          aria-labelledby="billing-address-details"
        >
          <li className="flex items-center mb-2">
            <FontAwesomeIcon icon={faAddressCard} className="mr-2 text-xl" />
            <p>
              {t("billPage.name")}: {order.userData.userName}
            </p>
          </li>
          <li className="flex items-center mb-2">
            <FontAwesomeIcon icon={faPhone} className="mr-2 text-xl" />
            <p>
              {t("billPage.phone")}:{order.userData.phoneNumber}
            </p>
          </li>
          <li className="flex items-center mb-2">
            <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-xl" />
            <p>
              {t("billPage.email")}: {order.userData.email}
            </p>
          </li>
          <li className="flex items-center mb-2">
            <FontAwesomeIcon
              icon={faLocationCrosshairs}
              className="mr-2 text-xl"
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
