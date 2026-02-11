import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hideAlert } from "./api/alertSlice";
import alertSound from "/alert-sound.wav";

const Alert = () => {
  const { message, visible } = useSelector((state) => state.alert);
  const dispatch = useDispatch();

  useEffect(() => {
    if (visible) {
      const audio = new Audio(alertSound);
      audio.play();
      const timer = setTimeout(() => {
        dispatch(hideAlert());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, dispatch]);

  if (!visible) return null;

  return (
    <>
      <div className="fixed top-2 right-1 z-50 lg:right-6 lg:top-4 xl:right-14 xl:top-10">
        <div
          className={`
          bg-emerald-700 border-l-4 border-emerald-500  text-white p-4 rounded-lg shadow-xl opacity-100`}
        >
          <p className="mt-2">{message}</p>
        </div>
      </div>
    </>
  );
};

export default Alert;
