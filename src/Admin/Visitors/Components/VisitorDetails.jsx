import React from "react";

function NoItemsMessage({ message }) {
  return (
    <div className="flex justify-center items-center w-full">
      <p className="font-bold md:text-xl text-center opacity-50 py-9">
        {message}
      </p>
    </div>
  );
}

function OrderHistorySection({ orders }) {

  const pendingOrders = orders.filter(
    (order) => order.orderId.orderState === "pending"
  );
  const recentOrders = orders.filter(
    (order) => order.orderId.orderState !== "pending"
  );

  return (
    <div className="w-full p-4 rounded-lg shadow-md">
      {orders.length === 0 ? (
        <NoItemsMessage message="No orders in history" />
      ) : (
        <>
          {pendingOrders.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2 text-yellow-600">
                Pending Orders
              </h3>
              {pendingOrders.map((order, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row mx-auto items-center py-3 px-4 mb-4 bg-white rounded-lg shadow-sm border border-gray-200"
                >
                  <img
                    src={order.orderId.cartList[0].frontImage}
                    alt=""
                    className="w-[70px] h-[80px] mx-auto sm:mx-0 object-cover object-center rounded md:mr-3"
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center w-full">
                    <p className="text-sm font-medium">
                      {order.orderId.cartList[0].title}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.orderId.cartList[0].size}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.orderId.cartList[0].color}
                    </p>
                    <p className="text-sm text-gray-600">
                      x{order.orderId.cartList[0].quantity}
                    </p>
                    <p className="text-sm font-medium">
                      {order.orderId.totalOrderPrice}
                    </p>
                    <p className="text-sm text-yellow-500">Pending</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {recentOrders.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2 text-green-600">
                Recent Orders
              </h3>
              {recentOrders?.map((order, index) => (
                <div
                  key={index}
                  className="flex flex-col mx-auto sm:flex-row items-center py-3 px-4 mb-4 bg-white rounded-lg shadow-sm border border-gray-200"
                >
                  <img
                    src={order.orderId.cartList[0].frontImage}
                    alt=""
                    className="w-[70px] h-[80px] mx-auto sm:mx-0 object-cover object-center rounded md:mr-3"
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center w-full">
                    <p className="text-sm font-medium">
                      {order.orderId.cartList[0].title}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.orderId.cartList[0].size}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.orderId.cartList[0].color}
                    </p>
                    <p className="text-sm text-gray-600">
                      {" "}
                      x{order.orderId.cartList[0].quantity}
                    </p>
                    <p className="text-sm font-medium">
                      {order.orderId.totalOrderPrice}
                    </p>
                    <p
                      className={`text-sm ${
                        order.orderId.orderState === "shipped"
                          ? "text-green-500"
                          : "text-gray-600"
                      }`}
                    >
                      {order.orderId.orderState}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function WishlistSection({ items }) {
  if (items.length === 0) {
    return <NoItemsMessage message="No wishlist items here" />;
  }

  return (
    <div className="w-full mx-auto sm:p-4 sm:flex gap-3 flex-wrap rounded-lg shadow-md">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-center py-3 px-4 mb-4 bg-white rounded-lg shadow-sm "
        >
          <img
            src={item.product.image}
            alt=""
            className="w-[70px] h-[80px] mx-auto sm:mx-0 object-cover object-center rounded md:mr-3"
          />
          <p className="text-sm font-medium">{item.product.title}</p>
        </div>
      ))}
    </div>
  );
}

function CartListSection({ items }) {
  if (items.length === 0) {
    return <NoItemsMessage message="No cart items here" />;
  }

  return (
    <div className="w-full md:p-4  rounded-lg shadow-md">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex  flex-col sm:flex-row items-center py-3 px-4 mb-4 bg-white rounded-lg shadow-sm"
        >
          <img
            src={item.product[item?.color]}
            alt=""
            className="w-[70px] h-[80px] mx-auto sm:mx-0 object-cover object-center rounded md:mr-3"
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center w-full">
            <p className="text-sm font-medium">{item.product.title}</p>
            <p className="text-sm text-gray-600">{item.size}</p>
            <p className="text-sm text-gray-600">{item.color}</p>
            <p className="text-sm text-gray-600">x{item.quantity}</p>
            <p className="text-sm font-medium">{item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function VisitorDetails({ open, selectedView, visitor }) {
  return (
    <div
      className={`transition-all duration-300  md:px-4 ${
        open
          ? "flex flex-col md:flex-row items-center max-w-full overflow-hidden gap-2"
          : "hidden"
      }`}
    >
      {selectedView === "wishlist" && (
        <WishlistSection items={visitor.wishList} />
      )}
      {selectedView === "orderHistory" && (
        <OrderHistorySection orders={visitor.orderHistory} />
      )}
      {selectedView === "cartlist" && (
        <CartListSection items={visitor.cartList} />
      )}
    </div>
  );
}

export default VisitorDetails;
