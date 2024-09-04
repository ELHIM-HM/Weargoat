import { useDispatch } from "react-redux";
import { showAllert } from "./alertSlice";
import socket from "./sockets/socket";
import { useEffect } from "react";
import { apiSlice } from "./apiSlice";

const useOrderNotification = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    socket.on("newOrder", (notification) => {
      if (notification.type === "newOrder") {
        console.log("New order has been received 👌");
        dispatch(apiSlice.util.invalidateTags(["Orders"]));
        dispatch(showAllert("New order has been received 👌"));
      }
    });

    return () => {
      socket.off("newOrder");
    };
  }, [dispatch]);

  return <div></div>;
};

export default useOrderNotification;
