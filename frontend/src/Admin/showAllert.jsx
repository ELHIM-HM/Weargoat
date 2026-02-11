import { useEffect, useState } from "react";

const ShowAllert = ({ status, message, duration = 3 }) => {
  const dur = duration * 1000;
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, dur);

    return () => clearTimeout(timer);
  }, [dur]);

  if (!isVisible) return null;

  const alertStyles = status === "err" 
    ? "bg-red-500 border-l-4 border-red-700" 
    : "bg-green-500 border-l-4 border-emerald-500";

  return (
    <div
      className={`fixed top-2 right-1 z-50 lg:right-6 lg:top-4 xl:right-14 xl:top-10 transition-opacity duration-500 ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className={`${alertStyles} text-white p-4 rounded-lg shadow-xl`}>
        <p className="text-lg font-bold">
          {status === "err" ? "Error" : "Success"}
        </p>
        <p className="mt-2">{message}</p>
      </div>
    </div>
  );
};

export default ShowAllert;