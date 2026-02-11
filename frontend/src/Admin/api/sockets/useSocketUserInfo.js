import React, { useEffect } from "react";
import socket from "./socket";

const useSocketUserInfo = (userId) => {
  useEffect(() => {
    if (userId) {
      console.log("send user connecting with id : ", userId);
      socket.emit("userInfo", { userId });
    }
  }, [userId]);
};

export default useSocketUserInfo;
