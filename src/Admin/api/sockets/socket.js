import { io } from "socket.io-client";

const serverURL = import.meta.env.VITE_SERVER_URL;

console.log(serverURL);

const socket = io(serverURL, {
  transports: ["websocket", "polling"],
});



export default socket;
