import React, { useEffect } from "react";
import socket from "./socket";

const useJoinToAdminRoom = (token) => {
  useEffect(() => {
    if (token) {
      console.log("send req to join to admin room  : ");
      socket.emit("joinAdminRoom", { token });
    }
  }, [token]);
};

export default useJoinToAdminRoom;
