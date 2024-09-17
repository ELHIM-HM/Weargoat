// import React, { useState, useRef, useEffect } from "react";
// import { Menu, Upload } from "lucide-react";
// import { useTranslation } from "react-i18next";
// import html2canvas from "html2canvas"; // Import html2canvas
// import { useDispatch } from "react-redux";

// import { addCustom } from "../../../../Admin/api/cart/cartSlice";
// import { useNavigate } from "react-router-dom";
// import { LazyLoadImage } from "react-lazy-load-image-component";
// import usePageNavigation from "../../../../Hooks/usePageNavigation";

// const Custom = () => {
//   const { t, i18n } = useTranslation();
//   const [category, setCategory] = useState("T-shirt");
//   const [color, setColor] = useState("white");
//   const [size, setSize] = useState("M");
//   const [view, setView] = useState("front");
//   const [showSidebar, setShowSidebar] = useState(false);
//   const [error, setError] = useState("");
//   const [errorSub, setErrorSub] = useState(false);
//   const [inputPlaceholder, setInputPlaceholder] = useState(
//     t("customDesign.chooseFile")
//   );
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { handleNavigation } = usePageNavigation();

//   const [designs, setDesigns] = useState({
//     front: {
//       image: null,
//       scale: 100,
//       rotation: 0,
//       width: 0,
//       height: 0,
//       x: 0,
//       y: 0,
//     },
//     back: {
//       image: null,
//       scale: 100,
//       rotation: 0,
//       width: 0,
//       height: 0,
//       x: 0,
//       y: 0,
//     },
//     leftSleeve: {
//       image: null,
//       scale: 100,
//       rotation: 0,
//       width: 0,
//       height: 0,
//       x: 0,
//       y: 0,
//     },
//     rightSleeve: {
//       image: null,
//       scale: 100,
//       rotation: 0,
//       width: 0,
//       height: 0,
//       x: 0,
//       y: 0,
//     },
//   });

//   const imageRefs = {
//     front: useRef(null),
//     back: useRef(null),
//     leftSleeve: useRef(null),
//     rightSleeve: useRef(null),
//   };

//   const imageMapping = {
//     "T-shirt": {
//       black: {
//         front:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/blackT-shirtFront_eajyw2.avif",
//         back: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402461/blackT-shirtBack_qfbdvw.avif",
//         rightSleeve:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/blackT-shirtRight_cqmqfj.avif",
//         leftSleeve:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402461/blackT-shirtLeft_ifftkd.avif",
//       },
//       white: {
//         front:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtFront_ojsclj.avif",
//         back: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtBack_zwzz8n.avif",
//         rightSleeve:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtRight_usevox.avif",
//         leftSleeve:
//           "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtLeft_ytcsqc.avif",
//       },
//     },
//   };

//   const initialFrames = {
//     "T-shirt": {
//       front: { x: 25, y: 24, width: 50, height: 60 },
//       back: { x: 25, y: 24, width: 50, height: 60 },
//       leftSleeve: { x: 10, y: 10, width: 75, height: 90 },
//       rightSleeve: { x: 11, y: 10, width: 80, height: 90 },
//     },
//   };

//   const [frames, setFrames] = useState(initialFrames);
//   const [fileNames, setFileNames] = useState({
//     front: t("customDesign.errorNoFile"),
//     back: t("customDesign.errorNoFile"),
//     leftSleeve: t("customDesign.errorNoFile"),
//     rightSleeve: t("customDesign.errorNoFile"),
//   });

//   useEffect(() => {
//     setFileNames({
//       front: t("customDesign.errorNoFile"),
//       back: t("customDesign.errorNoFile"),
//       leftSleeve: t("customDesign.errorNoFile"),
//       rightSleeve: t("customDesign.errorNoFile"),
//     });

//     setInputPlaceholder(t("customDesign.chooseFile"));
//   }, [i18n.language, t]);

//   const baseCapital = 100;
//   const [prices, setPrices] = useState({
//     front: 25, // Base price for front view
//     back: 25, // Base price for back view
//     leftSleeve: 10, // Base price for left sleeve
//     rightSleeve: 10, // Base price for right sleeve
//   });

//   const [totalPrice, setTotalPrice] = useState(baseCapital); // Total price state

//   const handleSubmit = async () => {
//     if (areAllDesignsNull()) {
//       setErrorSub(true);
//       return;
//     }

//     const selectedViews = Object.keys(designs).filter(
//       (view) => designs[view].image !== null
//     );

//     const capturedImages = {};

//     const captureImage = async (view) => {
//       try {
//         // Temporarily set the view to ensure the correct preview is visible
//         setView(view);

//         // Wait for the view change to be reflected in the DOM
//         await new Promise((resolve) => setTimeout(resolve, 0));

//         // Capture the full preview (design on the product)
//         const fullPreviewCanvas = await html2canvas(imageRefs[view].current, {
//           useCORS: true,
//           logging: true,
//           backgroundColor: null,
//           scale: 1,
//         });
//         const fullPreviewImageBase64 = fullPreviewCanvas.toDataURL("image/png");

//         // Get actual pixel width and height of the design from the stored dimensions
//         const { width, height } = designs[view].dimensions;
//         const cmWidth = calculateCm(width);
//         const cmHeight = calculateCm(height);

//         // Store both captured images, Base64 data, and dimensions for each view
//         capturedImages[view] = {
//           fullPreviewImageBase64, // Full preview image in Base64
//           dimensions: {
//             cmWidth, // Converted to cm
//             cmHeight, // Converted to cm
//           },
//         };
//       } catch (error) {
//         console.error(`Error capturing images for view: ${view}`, error);
//       }
//     };

//     // Capture images for all selected views
//     for (const view of selectedViews) {
//       await captureImage(view);
//     }

//     const obj = {
//       title: "Custom",
//       category,
//       quantity: 1,
//       color,
//       size,
//       totalPrice,
//       designs: selectedViews.reduce((result, view) => {
//         result[view] = designs[view];
//         return result;
//       }, {}),
//       capturedImages, // All captured images (full previews) in Base64 format with dimensions
//     };

//     dispatch(addCustom(obj));

//     // Reset designs and go back to the front view after submission
//     setDesigns({
//       front: {
//         image: null,
//         scale: 100,
//         rotation: 0,
//         width: 0,
//         height: 0,
//         x: 0,
//         y: 0,
//       },
//       back: {
//         image: null,
//         scale: 100,
//         rotation: 0,
//         width: 0,
//         height: 0,
//         x: 0,
//         y: 0,
//       },
//       leftSleeve: {
//         image: null,
//         scale: 100,
//         rotation: 0,
//         width: 0,
//         height: 0,
//         x: 0,
//         y: 0,
//       },
//       rightSleeve: {
//         image: null,
//         scale: 100,
//         rotation: 0,
//         width: 0,
//         height: 0,
//         x: 0,
//         y: 0,
//       },
//     });
//     setFileNames({
//       front: t("customDesign.errorNoFile"),
//       back: t("customDesign.errorNoFile"),
//       leftSleeve: t("customDesign.errorNoFile"),
//       rightSleeve: t("customDesign.errorNoFile"),
//     });
//     setView("front"); // Go back to front view
//     setTotalPrice(baseCapital); // Reset price to base capital

//     handleNavigation("/cart", () => import("../../../Cart/Cart"));
//   };

//   // Convert percentage to pixels based on container size
//   const percentageToPx = (percentage, containerSize) =>
//     (percentage / 100) * containerSize;

//   // Convert pixels to percentage based on container size
//   const pxToPercentage = (px, containerSize) => (px / containerSize) * 100;
//   const calculateCm = (pixels) => {
//     const DPI = 300;
//     return (pixels / DPI) * 2.54;
//   };
//   const handleUploadDesign = (event) => {
//     setError("");
//     const file = event.target.files[0];
//     if (file) {
//       const fileType = file.type.split("/")[1];
//       if (fileType === "png" || fileType === "jpeg" || fileType === "jpg") {
//         if (file.size <= 5 * 1024 * 1024) {
//           const reader = new FileReader();
//           reader.onloadend = () => {
//             const base64Data = reader.result;
//             const img = new Image();
//             img.onload = () => {
//               const containerWidth = currentFrame.width * 10; // Assume 1000px base width
//               const containerHeight = currentFrame.height * 10; // Assume 1000px base height
//               const aspectRatio = img.width / img.height;
//               let width, height;
//               // Calculate the design's dimensions
//               if (containerWidth / containerHeight > aspectRatio) {
//                 height = containerHeight;
//                 width = height * aspectRatio;
//               } else {
//                 width = containerWidth;
//                 height = width / aspectRatio;
//               }
//               const initialX = (containerWidth - width) / 2;
//               const initialY = (containerHeight - height) / 2;
//               const initialXPercentage = pxToPercentage(
//                 initialX,
//                 containerWidth
//               );
//               const initialYPercentage = pxToPercentage(
//                 initialY,
//                 containerHeight
//               );
//               const widthPercentage = pxToPercentage(width, containerWidth);
//               const heightPercentage = pxToPercentage(height, containerHeight);
//               // Update the designs state for the specified view
//               setDesigns((prev) => ({
//                 ...prev,
//                 [view]: {
//                   image: base64Data, // Store Base64 data
//                   width: widthPercentage, // Store width percentage
//                   height: heightPercentage, // Store height percentage
//                   scale: 100,
//                   rotation: 0,
//                   x: initialXPercentage, // Store x position
//                   y: initialYPercentage, // Store y position
//                   dimensions: { width, height, initialX, initialY },
//                 },
//               }));
//               setFileNames((prev) => ({ ...prev, [view]: file.name }));
//               updateTotalPrice(view, true); // Update total price when design is uploaded
//             };
//             img.src = base64Data;
//           };
//           reader.readAsDataURL(file); // Convert file to Base64

//           // Create a new File object with a unique name
//           const uniqueFile = new File([file], `${file.name}_${Date.now()}`);

//           // Update the input's value with the new File object
//           event.target.value = null;
//           event.target.files = event.target.files.item(0) ? [uniqueFile] : [];

//           setError("");
//           setErrorSub(false);
//         } else {
//           setError(t("customDesign.errorFileTooLarge"));
//         }
//       } else {
//         setError(t("customDesign.errorInvalidFileType"));
//       }
//     }
//     toggleSidebar();
//   };

//   const updateTotalPrice = (view, isAdding) => {
//     const priceOfView = prices[view];
//     setTotalPrice((prevTotal) =>
//       isAdding ? prevTotal + priceOfView : prevTotal - priceOfView
//     );
//   };
//   const handleChangeView = (type) => {
//     setView(type);
//     setError("");
//   };

//   const views = ["front", "back", "leftSleeve", "rightSleeve"];
//   const translatedView = t(`customDesign.views.${view}`);

//   const handleScaleChange = (e) => {
//     const newScale = Number(e.target.value) != 0 ? Number(e.target.value) : 100;

//     setDesigns((prev) => {
//       // Get the current width and height in percentage
//       const originalWidth = prev[view].width / (prev[view].scale / 100);
//       const originalHeight = prev[view].height / (prev[view].scale / 100);

//       // Calculate new width and height based on the new scale
//       const newWidth = originalWidth * (newScale / 100);
//       const newHeight = originalHeight * (newScale / 100);

//       // Adjust x and y to ensure the design remains centered (if necessary)
//       const newX = prev[view].x + (prev[view].width - newWidth) / 2;
//       const newY = prev[view].y + (prev[view].height - newHeight) / 2;

//       return {
//         ...prev,
//         [view]: {
//           ...prev[view],
//           scale: newScale, // Update the scale value
//           width: newWidth, // Update the new width in percentage
//           height: newHeight, // Update the new height in percentage
//           x: Math.max(0, Math.min(newX, 100 - newWidth)), // Ensure it stays within bounds
//           y: Math.max(0, Math.min(newY, 100 - newHeight)), // Ensure it stays within bounds
//         },
//       };
//     });
//   };

//   const handleRotationChange = (e) => {
//     setDesigns((prev) => ({
//       ...prev,
//       [view]: { ...prev[view], rotation: e.target.value },
//     }));
//   };

//   const handleRemoveDesign = () => {
//     setDesigns((prev) => ({
//       ...prev,
//       [view]: {
//         ...prev[view],
//         image: null,
//         scale: 100,
//         rotation: 0,
//         x: 0,
//         y: 0,
//       },
//     }));
//     setFileNames((prev) => ({
//       ...prev,
//       [view]: t("customDesign.errorNoFile"),
//     }));
//     updateTotalPrice(view, false); // Update total price when design is removed
//     toggleSidebar();
//   };

//   const areAllDesignsNull = () => {
//     return Object.values(designs).every((design) => design.image === null);
//   };

//   const currentFrame = frames[category][view];

//   const toggleSidebar = () => setShowSidebar(!showSidebar);

//   // Draggable logic
//   const handleMouseDown = (e) => {
//     e.preventDefault();

//     const containerWidth = currentFrame.width * 10;
//     const containerHeight = currentFrame.height * 10;

//     let startX = e.clientX;
//     let startY = e.clientY;

//     const onMouseMove = (e) => {
//       const deltaX = e.clientX - startX;
//       const deltaY = e.clientY - startY;

//       setDesigns((prev) => {
//         const newXPx = percentageToPx(prev[view].x, containerWidth) + deltaX;
//         const newYPx = percentageToPx(prev[view].y, containerHeight) + deltaY;

//         const newX = pxToPercentage(newXPx, containerWidth);
//         const newY = pxToPercentage(newYPx, containerHeight);

//         return {
//           ...prev,
//           [view]: {
//             ...prev[view],
//             x: Math.max(0, Math.min(newX, 100 - prev[view].width)),
//             y: Math.max(0, Math.min(newY, 100 - prev[view].height)),
//           },
//         };
//       });

//       startX = e.clientX;
//       startY = e.clientY;
//     };

//     const onMouseUp = () => {
//       window.removeEventListener("mousemove", onMouseMove);
//       window.removeEventListener("mouseup", onMouseUp);
//     };

//     window.addEventListener("mousemove", onMouseMove);
//     window.addEventListener("mouseup", onMouseUp);
//   };

//   const moveDesign = (direction) => {
//     setDesigns((prev) => {
//       const containerWidth = currentFrame.width * 10; // Assuming a base width of 1000px
//       const containerHeight = currentFrame.height * 10; // Assuming a base height of 1000px
//       const moveDistancePx = 5; // Move by 5 pixels

//       let newXPx = percentageToPx(prev[view].x, containerWidth);
//       let newYPx = percentageToPx(prev[view].y, containerHeight);

//       switch (direction) {
//         case "left":
//           newXPx = Math.max(newXPx - moveDistancePx, 0);
//           break;
//         case "right":
//           newXPx = Math.min(
//             newXPx + moveDistancePx,
//             containerWidth -
//               prev[view].width *
//                 (prev[view].scale / 100) *
//                 (containerWidth / 100)
//           );
//           break;
//         case "up":
//           newYPx = Math.max(newYPx - moveDistancePx, 0);
//           break;
//         case "down":
//           newYPx = Math.min(
//             newYPx + moveDistancePx,
//             containerHeight -
//               prev[view].height *
//                 (prev[view].scale / 100) *
//                 (containerHeight / 100)
//           );
//           break;
//         default:
//           break;
//       }

//       // Convert the pixel values back to percentages
//       const newX = pxToPercentage(newXPx, containerWidth);
//       const newY = pxToPercentage(newYPx, containerHeight);

//       return {
//         ...prev,
//         [view]: { ...prev[view], x: newX, y: newY },
//       };
//     });
//   };

//   return (
//     <section id="customDesign" className="bg-gray-100">
//       <div className="sm:container sm:mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-8 text-center">
//           {t("customDesign.customDesignTitle")}
//         </h1>
//         <div className="flex flex-col lg:flex-row gap-8">
//           <span
//             className={`fixed top-0 left-0 bg-black opacity-80 w-full h-full z-40 ${
//               showSidebar ? "block" : "hidden"
//             }`}
//           ></span>
//           <aside
//             className={`w-3/4 lg:w-1/3 bg-white p-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out ${
//               showSidebar ? "fixed inset-0 z-50" : "hidden lg:block"
//             } `}
//             aria-label="Customization Sidebar"
//             aria-hidden={!showSidebar}
//           >
//             <button
//               onClick={toggleSidebar}
//               className={`lg:hidden absolute top-4 ${
//                 i18n.language == "ar" ? "left-4" : "right-4"
//               } text-gray-500 hover:text-gray-700`}
//               aria-label={t("customDesign.closeSidebar")}
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-6 w-6"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M6 18L18 6M6 6l12 12"
//                 />
//               </svg>
//             </button>
//             <h2 className="text-xl font-semibold mb-6">
//               {t("customDesign.customizeYourDesign")}
//             </h2>
//             <div className="space-y-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   {t("customDesign.category")}
//                 </label>
//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                   aria-label={t("customDesign.category")}
//                 >
//                   <option value="T-shirt">{t("customDesign.T-shirt")}</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   {t("customDesign.color")}
//                 </label>
//                 <div className="flex">
//                   <button
//                     onClick={() => setColor("black")}
//                     className={`w-8 h-8 rounded-full bg-black  mx-2 ${
//                       color === "black" ? "ring-2 ring-offset-2" : ""
//                     }`}
//                     aria-label={t("customDesign.blackColor")}
//                   ></button>
//                   <button
//                     onClick={() => setColor("white")}
//                     mx-2
//                     className={`w-8 h-8 rounded-full bg-white border mx-2 border-gray-300 ${
//                       color === "white" ? "ring-2 ring-offset-2" : ""
//                     }`}
//                     aria-label={t("customDesign.whiteColor")}
//                   ></button>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   {t("customDesign.size")}
//                 </label>
//                 <select
//                   value={size}
//                   onChange={(e) => setSize(e.target.value)}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                   aria-label={t("customDesign.size")}
//                 >
//                   <option value="S">S</option>
//                   <option value="M">M</option>
//                   <option value="L">L</option>
//                   <option value="XL">XL</option>
//                   <option value="2XL">2XL</option>
//                   <option value="3XL">3XL</option>
//                   <option value="4XL">4XL</option>
//                   <option value="5XL">5XL</option>
//                 </select>
//               </div>
//               <div>
//                 <p className="block text-sm font-medium text-gray-700 mb-1">
//                   {t("customDesign.uploadDesignFor", { view: translatedView })}
//                 </p>
//                 <div className="flex gap-1 items-center">
//                   <input
//                     id="inputDesign"
//                     type="file"
//                     accept="image/*"
//                     className="hidden w-[100px]"
//                     onChange={handleUploadDesign}
//                   />
//                   <label htmlFor="inputDesign">
//                     <Upload className=" inline text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-black cursor-pointer mx-2" />
//                     <p className="text-sm font-normal opacity-50 inline ">
//                       {fileNames[view]}
//                     </p>
//                   </label>
//                 </div>
//                 {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
//                 {designs[view].image && (
//                   <button
//                     onClick={handleRemoveDesign}
//                     className="mt-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
//                   >
//                     {t("customDesign.removeDesign")}
//                   </button>
//                 )}
//               </div>

//               {designs[view].image && (
//                 <div className="hidden sm:block">
//                   <div className="flex mt-4 flex-wrap sm:flex-nowrap gap-2">
//                     <button
//                       onClick={() => moveDesign("up")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveUp")}
//                     >
//                       {t("customDesign.moveUp")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("left")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveLeft")}
//                     >
//                       {t("customDesign.moveLeft")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("down")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveDown")}
//                     >
//                       {t("customDesign.moveDown")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("right")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveRight")}
//                     >
//                       {t("customDesign.moveRight")}
//                     </button>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       {t("customDesign.scale")}
//                     </label>
//                     <input
//                       type="range"
//                       min="20"
//                       max="200"
//                       value={designs[view].scale}
//                       onChange={handleScaleChange}
//                       className="custom-range w-full"
//                       aria-label="Scale Design"
//                     />
//                     <input
//                       type="number"
//                       min="20"
//                       max="200"
//                       value={designs[view].scale}
//                       onChange={handleScaleChange}
//                       className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       {t("customDesign.rotation")}
//                     </label>
//                     <input
//                       type="range"
//                       min="-180"
//                       max="180"
//                       value={designs[view].rotation}
//                       onChange={handleRotationChange}
//                       className="custom-range w-full"
//                       aria-label="Rotate Design"
//                     />
//                     <input
//                       type="number"
//                       min="-180"
//                       max="180"
//                       value={designs[view].rotation}
//                       onChange={handleRotationChange}
//                       className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           </aside>
//           <div className="w-full lg:w-2/3 flex flex-col items-center">
//             <div className="flex justify-center space-x-2 sm:space-x-4 mb-4">
//               <button
//                 className={`px-2  sm:px-4 py-2 rounded relative ${
//                   i18n.language == "ar" ? "ml-2" : "mr-2"
//                 } ${
//                   view === "front"
//                     ? "bg-black text-white"
//                     : "bg-gray-200 text-gray-700"
//                 }`}
//                 onClick={() => handleChangeView("front")}
//                 aria-label={t("customDesign.viewFront")}
//               >
//                 {t("customDesign.viewFront")}
//                 <span
//                   className={`absolute top-[-5px] ${
//                     i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
//                   } text-white text-[11px] bg-black px-[2px] rounded-full`}
//                 >
//                   {designs["front"].image != null
//                     ? `+${prices["front"]} ${
//                         i18n.language === "ar" ? "دم" : "Dh"
//                       }`
//                     : ""}
//                 </span>
//               </button>
//               {category !== "Cap" && (
//                 <>
//                   <button
//                     className={`px-2  sm:px-4 py-2 rounded relative ${
//                       view === "back"
//                         ? "bg-black text-white"
//                         : "bg-gray-200 text-gray-700"
//                     }`}
//                     onClick={() => handleChangeView("back")}
//                     aria-label={t("customDesign.viewBack")}
//                   >
//                     {t("customDesign.viewBack")}
//                     <span
//                       className={`absolute top-[-5px] ${
//                         i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
//                       } text-white text-[11px] bg-black px-[2px] rounded-full`}
//                     >
//                       {designs["back"].image != null
//                         ? `+${prices["back"]} ${
//                             i18n.language === "ar" ? "دم" : "Dh"
//                           }`
//                         : ""}
//                     </span>
//                   </button>
//                   <button
//                     className={`px-2  sm:px-4 py-2 rounded relative ${
//                       view === "leftSleeve"
//                         ? "bg-black text-white"
//                         : "bg-gray-200 text-gray-700"
//                     }`}
//                     onClick={() => handleChangeView("leftSleeve")}
//                     aria-label={t("customDesign.viewLeftSleeve")}
//                   >
//                     {t("customDesign.viewLeftSleeve")}
//                     <span
//                       className={`absolute top-[-5px] ${
//                         i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
//                       } text-white text-[11px] bg-black px-[2px] rounded-full`}
//                     >
//                       {designs["leftSleeve"].image != null
//                         ? `+${prices["leftSleeve"]} ${
//                             i18n.language === "ar" ? "دم" : "Dh"
//                           }`
//                         : ""}
//                     </span>
//                   </button>
//                   <button
//                     className={`px-2  sm:px-4 py-2 rounded relative ${
//                       view === "rightSleeve"
//                         ? "bg-black text-white"
//                         : "bg-gray-200 text-gray-700"
//                     }`}
//                     onClick={() => handleChangeView("rightSleeve")}
//                     aria-label={t("customDesign.viewRightSleeve")}
//                   >
//                     {t("customDesign.viewRightSleeve")}
//                     <span
//                       className={`absolute top-[-5px] ${
//                         i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
//                       } text-white text-[11px] bg-black px-[2px] rounded-full`}
//                     >
//                       {designs["rightSleeve"].image != null
//                         ? `+${prices["rightSleeve"]} ${
//                             i18n.language === "ar" ? "دم" : "Dh"
//                           }`
//                         : ""}
//                     </span>
//                   </button>
//                 </>
//               )}
//             </div>
//             <div className="text-center text-sm mb-4">
//               <p>{t("customDesign.atLeastOneView")}</p>
//             </div>
//             <div
//               className="relative w-[300px] h-[400px] sm:w-[500px] sm:h-[600px] space-x-[auto]"
//               aria-label="Design Preview Section"
//             >
//               {views.map((viewType) => {
//                 const currentImage = imageMapping[category][color][viewType];
//                 return (
//                   <div
//                     key={viewType}
//                     className={`absolute w-full h-full  ${
//                       view === viewType ? "block" : "hidden"
//                     }`}
//                     ref={imageRefs[viewType]}
//                   >
//                     <LazyLoadImage
//                       className="w-full h-full object-cover rounded-lg shadow-lg mx-auto"
//                       src={currentImage}
//                       alt={`${category} ${color} ${viewType}`}
//                       width="auto"
//                       height="auto"
//                     />
//                     <div
//                       className={`absolute border-2 border-dashed  ${
//                         designs[view].image
//                           ? "border-opacity-0"
//                           : "border-opacity-50"
//                       }                                             
//                        ${color === "white" ? "border-black" : "border-white"}`}
//                       style={{
//                         left: `${currentFrame.x}%`,
//                         top: `${currentFrame.y}%`,
//                         width: `${currentFrame.width}%`,
//                         height: `${currentFrame.height}%`,
//                         overflow: "hidden",
//                       }}
//                     >
//                       {designs[viewType].image && (
//                         <img
//                           src={designs[viewType].image}
//                           alt="Design Preview"
//                           className="absolute mx-auto "
//                           style={{
//                             top: `${designs[viewType].y}%`,
//                             left: `${designs[viewType].x}%`,
//                             width: `${designs[viewType].width}%`,
//                             height: `${designs[viewType].height}%`,
//                             transform: `rotate(${designs[viewType].rotation}deg)`,
//                             cursor: "move",
//                           }}
//                           onMouseDown={handleMouseDown}
//                         />
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//             <div className="sm:hidden">
//               {designs[view].image && (
//                 <>
//                   <div className=" mt-4 flex flex-wrap sm:flex-nowrap gap-2">
//                     <button
//                       onClick={() => moveDesign("up")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveUp")}
//                     >
//                       {t("customDesign.moveUp")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("left")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveLeft")}
//                     >
//                       {t("customDesign.moveLeft")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("down")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveDown")}
//                     >
//                       {t("customDesign.moveDown")}
//                     </button>
//                     <button
//                       onClick={() => moveDesign("right")}
//                       className="px-3 py-2 bg-gray-300 rounded"
//                       aria-label={t("customDesign.moveRight")}
//                     >
//                       {t("customDesign.moveRight")}
//                     </button>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       {t("customDesign.scale")}
//                     </label>
//                     <input
//                       type="range"
//                       min="20"
//                       max="200"
//                       value={designs[view].scale}
//                       onChange={handleScaleChange}
//                       className="custom-range w-full"
//                       aria-label="Scale Design"
//                     />
//                     <input
//                       type="number"
//                       min="20"
//                       max="200"
//                       value={designs[view].scale}
//                       onChange={handleScaleChange}
//                       className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       {t("customDesign.rotation")}
//                     </label>
//                     <input
//                       type="range"
//                       min="-180"
//                       max="180"
//                       value={designs[view].rotation}
//                       onChange={handleRotationChange}
//                       className="custom-range w-full"
//                       aria-label="Rotate Design"
//                     />
//                     <input
//                       type="number"
//                       min="-180"
//                       max="180"
//                       value={designs[view].rotation}
//                       onChange={handleRotationChange}
//                       className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
//                     />
//                   </div>
//                 </>
//               )}
//             </div>

//             <div className="flex justify-center w-full mt-8">
//               <div
//                 className={`${
//                   totalPrice === baseCapital ? "hidden" : "block"
//                 }  text-sm font-semibold text-gray-700`}
//               >
//                 <p>
//                   {t("customDesign.totalPrice")}:{" "}
//                   <span className="text-black">
//                     {totalPrice !== baseCapital ? totalPrice : 0}{" "}
//                     {i18n.language === "ar" ? "درهم" : "Dh"}{" "}
//                   </span>
//                 </p>
//               </div>
//             </div>
//             <div className="mt-0 text-center">
//               <div
//                 className={`flex items-center ${
//                   i18n.language == "ar" ? "flex-row-reverse" : "flex-row"
//                 }`}
//               >
//                 <button
//                   onClick={handleSubmit}
//                   className="px-6 py-3 bg-black text-white border rounded shadow-lg hover:text-black hover:bg-white focus:outline-none transition-colors duration-200"
//                   aria-label={t("customDesign.submitDesign")}
//                 >
//                   {t("customDesign.submitDesign")}
//                 </button>
//                 <button
//                   onClick={toggleSidebar}
//                   className="lg:hidden bg-black text-white p-3 rounded shadow-lg"
//                   aria-label={t("customDesign.openSidebar")}
//                 >
//                   <Menu size={24} />
//                 </button>
//               </div>
//               {errorSub && (
//                 <p className="text-red-500 text-sm mt-2">
//                   {t("customDesign.noDesignUploaded")}
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Custom;

import React, { useState, useRef, useEffect } from "react";
import { Menu, Upload } from "lucide-react";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas"; // Import html2canvas
import { useDispatch } from "react-redux";

import { addCustom } from "../../../../Admin/api/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import usePageNavigation from "../../../../Hooks/usePageNavigation";

const Custom = () => {
  const { t, i18n } = useTranslation();
  const [category, setCategory] = useState("T-shirt");
  const [color, setColor] = useState("white");
  const [size, setSize] = useState("M");
  const [view, setView] = useState("front");
  const [showSidebar, setShowSidebar] = useState(false);
  const [error, setError] = useState("");
  const [errorSub, setErrorSub] = useState(false);
  const [inputPlaceholder, setInputPlaceholder] = useState(
    t("customDesign.chooseFile")
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleNavigation } = usePageNavigation();

  const [designs, setDesigns] = useState({
    front: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    back: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    leftSleeve: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    rightSleeve: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
  });

  const imageRefs = {
    front: useRef(null),
    back: useRef(null),
    leftSleeve: useRef(null),
    rightSleeve: useRef(null),
  };

  const imageMapping = {
    "T-shirt": {
      black: {
        front:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/blackT-shirtFront_eajyw2.avif",
        back: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402461/blackT-shirtBack_qfbdvw.avif",
        rightSleeve:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/blackT-shirtRight_cqmqfj.avif",
        leftSleeve:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402461/blackT-shirtLeft_ifftkd.avif",
      },
      white: {
        front:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtFront_ojsclj.avif",
        back: "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtBack_zwzz8n.avif",
        rightSleeve:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtRight_usevox.avif",
        leftSleeve:
          "https://res.cloudinary.com/dtiidnqcq/image/upload/v1725402460/whiteT-shirtLeft_ytcsqc.avif",
      },
    },
  };

  const initialFrames = {
    "T-shirt": {
      front: { x: 25, y: 24, width: 50, height: 60 },
      back: { x: 25, y: 24, width: 50, height: 60 },
      leftSleeve: { x: 10, y: 10, width: 75, height: 90 },
      rightSleeve: { x: 11, y: 10, width: 80, height: 90 },
    },
  };

  const [frames, setFrames] = useState(initialFrames);
  const [fileNames, setFileNames] = useState({
    front: t("customDesign.errorNoFile"),
    back: t("customDesign.errorNoFile"),
    leftSleeve: t("customDesign.errorNoFile"),
    rightSleeve: t("customDesign.errorNoFile"),
  });

  useEffect(() => {
    setFileNames({
      front: t("customDesign.errorNoFile"),
      back: t("customDesign.errorNoFile"),
      leftSleeve: t("customDesign.errorNoFile"),
      rightSleeve: t("customDesign.errorNoFile"),
    });

    setInputPlaceholder(t("customDesign.chooseFile"));
  }, [i18n.language, t]);

  const baseCapital = 100;
  const [prices, setPrices] = useState({
    front: 40, // Base price for front view
    back: 40, // Base price for back view
    leftSleeve: 30, // Base price for left sleeve
    rightSleeve: 30, // Base price for right sleeve
  });

  const [totalPrice, setTotalPrice] = useState(baseCapital); // Total price state

 const handleSubmit = async () => {
  if (areAllDesignsNull()) {
    setErrorSub(true);
    return;
  }

  const selectedViews = Object.keys(designs).filter(
    (view) => designs[view].image !== null
  );

  const capturedImages = {};

  const captureImage = async (view) => {
    try {
      // Temporarily set the view to ensure the correct preview is visible
      setView(view);

      // Wait for the view change to be reflected in the DOM
      await new Promise((resolve) => setTimeout(resolve, 0));

      // Capture the full preview (design on the product)
      const fullPreviewCanvas = await html2canvas(imageRefs[view].current, {
        useCORS: true,
        logging: true,
        backgroundColor: null,
        scale: 1,
      });
      const fullPreviewImageBase64 = fullPreviewCanvas.toDataURL("image/png");

      // Get actual pixel width and height of the design from the stored dimensions
      const { width, height } = designs[view].dimensions;
      const cmWidth = calculateCm(width);
      const cmHeight = calculateCm(height);

      // Store both captured images, Base64 data, and dimensions for each view
      capturedImages[view] = {
        fullPreviewImageBase64, // Full preview image in Base64
        dimensions: {
          cmWidth, // Converted to cm
          cmHeight, // Converted to cm
        },
      };
    } catch (error) {
      console.error(`Error capturing images for view: ${view}`, error);
    }
  };

  // Capture images for all selected views
  for (const view of selectedViews) {
    await captureImage(view);
  }

  const obj = {
    title: "Custom",
    category,
    quantity: 1,
    color,
    size,
    totalPrice,
    designs: selectedViews.reduce((result, view) => {
      result[view] = designs[view];
      return result;
    }, {}),
    capturedImages, // All captured images (full previews) in Base64 format with dimensions
  };
  dispatch(addCustom(obj));

  // Get the handle element and create the image element
  const handle = document.querySelector("#customDesign");
  handle.innerHTML = ''; // Clear any previous content
  
  // Create an image element for each captured image and append it to #customDesign
  for (const view of selectedViews) {
    const img = document.createElement("img");
    img.src = capturedImages[view].fullPreviewImageBase64;
    img.alt = view; // Optional: Set alt text for accessibility
    img.style.maxWidth = "100%"; // Adjust style as needed
    img.style.height = "auto"; // Adjust style as needed
    handle.appendChild(img);
  }

  // Reset designs and go back to the front view after submission
  setDesigns({
    front: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    back: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    leftSleeve: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
    rightSleeve: {
      image: null,
      scale: 100,
      rotation: 0,
      width: 0,
      height: 0,
      x: 0,
      y: 0,
    },
  });
  setFileNames({
    front: t("customDesign.errorNoFile"),
    back: t("customDesign.errorNoFile"),
    leftSleeve: t("customDesign.errorNoFile"),
    rightSleeve: t("customDesign.errorNoFile"),
  });
  setView("front"); // Go back to front view
  setTotalPrice(baseCapital); // Reset price to base capital

  // handleNavigation("/cart", () => import("../../../Cart/Cart"));
};

  // Convert percentage to pixels based on container size
  const percentageToPx = (percentage, containerSize) =>
    (percentage / 100) * containerSize;

  // Convert pixels to percentage based on container size
  const pxToPercentage = (px, containerSize) => (px / containerSize) * 100;
  const calculateCm = (pixels) => {
    const DPI = 300;
    return (pixels / DPI) * 2.54;
  };
  const handleUploadDesign = (event) => {
    setError("");
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type.split("/")[1];
      if (fileType === "png" || fileType === "jpeg" || fileType === "jpg") {
        if (file.size <= 5 * 1024 * 1024) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64Data = reader.result;
            const img = new Image();
            img.onload = () => {
              const containerWidth = currentFrame.width * 10; // Assume 1000px base width
              const containerHeight = currentFrame.height * 10; // Assume 1000px base height
              const aspectRatio = img.width / img.height;
              let width, height;
              // Calculate the design's dimensions
              if (containerWidth / containerHeight > aspectRatio) {
                height = containerHeight;
                width = height * aspectRatio;
              } else {
                width = containerWidth;
                height = width / aspectRatio;
              }
              const initialX = (containerWidth - width) / 2;
              const initialY = (containerHeight - height) / 2;
              const initialXPercentage = pxToPercentage(
                initialX,
                containerWidth
              );
              const initialYPercentage = pxToPercentage(
                initialY,
                containerHeight
              );
              const widthPercentage = pxToPercentage(width, containerWidth);
              const heightPercentage = pxToPercentage(height, containerHeight);
              // Update the designs state for the specified view
              setDesigns((prev) => ({
                ...prev,
                [view]: {
                  image: base64Data, // Store Base64 data
                  width: widthPercentage, // Store width percentage
                  height: heightPercentage, // Store height percentage
                  scale: 100,
                  rotation: 0,
                  x: initialXPercentage, // Store x position
                  y: initialYPercentage, // Store y position
                  dimensions: { width, height, initialX, initialY },
                },
              }));
              setFileNames((prev) => ({ ...prev, [view]: file.name }));
              updateTotalPrice(view, true); // Update total price when design is uploaded
            };
            img.src = base64Data;
          };
          reader.readAsDataURL(file); // Convert file to Base64

          // Create a new File object with a unique name
          const uniqueFile = new File([file], `${file.name}_${Date.now()}`);

          // Update the input's value with the new File object
          event.target.value = null;
          event.target.files = event.target.files.item(0) ? [uniqueFile] : [];

          setError("");
          setErrorSub(false);
        } else {
          setError(t("customDesign.errorFileTooLarge"));
        }
      } else {
        setError(t("customDesign.errorInvalidFileType"));
      }
    }
    toggleSidebar();
  };

  const updateTotalPrice = (view, isAdding) => {
    const priceOfView = prices[view];
    setTotalPrice((prevTotal) =>
      isAdding ? prevTotal + priceOfView : prevTotal - priceOfView
    );
  };
  const handleChangeView = (type) => {
    setView(type);
    setError("");
  };

  const views = ["front", "back", "leftSleeve", "rightSleeve"];
  const translatedView = t(`customDesign.views.${view}`);

  const handleScaleChange = (e) => {
    const newScale = Number(e.target.value) != 0 ? Number(e.target.value) : 100;

    setDesigns((prev) => {
      // Get the current width and height in percentage
      const originalWidth = prev[view].width / (prev[view].scale / 100);
      const originalHeight = prev[view].height / (prev[view].scale / 100);

      // Calculate new width and height based on the new scale
      const newWidth = originalWidth * (newScale / 100);
      const newHeight = originalHeight * (newScale / 100);

      // Adjust x and y to ensure the design remains centered (if necessary)
      const newX = prev[view].x + (prev[view].width - newWidth) / 2;
      const newY = prev[view].y + (prev[view].height - newHeight) / 2;

      return {
        ...prev,
        [view]: {
          ...prev[view],
          scale: newScale, // Update the scale value
          width: newWidth, // Update the new width in percentage
          height: newHeight, // Update the new height in percentage
          x: Math.max(0, Math.min(newX, 100 - newWidth)), // Ensure it stays within bounds
          y: Math.max(0, Math.min(newY, 100 - newHeight)), // Ensure it stays within bounds
        },
      };
    });
  };

  const handleRotationChange = (e) => {
    setDesigns((prev) => ({
      ...prev,
      [view]: { ...prev[view], rotation: e.target.value },
    }));
  };

  const handleRemoveDesign = () => {
    setDesigns((prev) => ({
      ...prev,
      [view]: {
        ...prev[view],
        image: null,
        scale: 100,
        rotation: 0,
        x: 0,
        y: 0,
      },
    }));
    setFileNames((prev) => ({
      ...prev,
      [view]: t("customDesign.errorNoFile"),
    }));
    updateTotalPrice(view, false); // Update total price when design is removed
    toggleSidebar();
  };

  const areAllDesignsNull = () => {
    return Object.values(designs).every((design) => design.image === null);
  };

  const currentFrame = frames[category][view];

  const toggleSidebar = () => setShowSidebar(!showSidebar);

  // Draggable logic
  const handleMouseDown = (e) => {
    e.preventDefault();

    const containerWidth = currentFrame.width * 10;
    const containerHeight = currentFrame.height * 10;

    let startX = e.clientX;
    let startY = e.clientY;

    const onMouseMove = (e) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      setDesigns((prev) => {
        const newXPx = percentageToPx(prev[view].x, containerWidth) + deltaX;
        const newYPx = percentageToPx(prev[view].y, containerHeight) + deltaY;

        const newX = pxToPercentage(newXPx, containerWidth);
        const newY = pxToPercentage(newYPx, containerHeight);

        return {
          ...prev,
          [view]: {
            ...prev[view],
            x: Math.max(0, Math.min(newX, 100 - prev[view].width)),
            y: Math.max(0, Math.min(newY, 100 - prev[view].height)),
          },
        };
      });

      startX = e.clientX;
      startY = e.clientY;
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const moveDesign = (direction) => {
    setDesigns((prev) => {
      const containerWidth = currentFrame.width * 10; // Assuming a base width of 1000px
      const containerHeight = currentFrame.height * 10; // Assuming a base height of 1000px
      const moveDistancePx = 5; // Move by 5 pixels

      let newXPx = percentageToPx(prev[view].x, containerWidth);
      let newYPx = percentageToPx(prev[view].y, containerHeight);

      switch (direction) {
        case "left":
          newXPx = Math.max(newXPx - moveDistancePx, 0);
          break;
        case "right":
          newXPx = Math.min(
            newXPx + moveDistancePx,
            containerWidth -
              prev[view].width *
                (prev[view].scale / 100) *
                (containerWidth / 100)
          );
          break;
        case "up":
          newYPx = Math.max(newYPx - moveDistancePx, 0);
          break;
        case "down":
          newYPx = Math.min(
            newYPx + moveDistancePx,
            containerHeight -
              prev[view].height *
                (prev[view].scale / 100) *
                (containerHeight / 100)
          );
          break;
        default:
          break;
      }

      // Convert the pixel values back to percentages
      const newX = pxToPercentage(newXPx, containerWidth);
      const newY = pxToPercentage(newYPx, containerHeight);

      return {
        ...prev,
        [view]: { ...prev[view], x: newX, y: newY },
      };
    });
  };

  return (
    <section id="customDesign" className="bg-gray-100">
      <div className="sm:container sm:mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">
          {t("customDesign.customDesignTitle")}
        </h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <span
            className={`fixed top-0 left-0 bg-black opacity-80 w-full h-full z-40 ${
              showSidebar ? "block" : "hidden"
            }`}
          ></span>
          <aside
            className={`w-3/4 lg:w-1/3 bg-white p-6 rounded-lg shadow-lg transition-all duration-300 ease-in-out ${
              showSidebar ? "fixed inset-0 z-50" : "hidden lg:block"
            } `}
            aria-label="Customization Sidebar"
            aria-hidden={!showSidebar}
          >
            <button
              onClick={toggleSidebar}
              className={`lg:hidden absolute top-4 ${
                i18n.language == "ar" ? "left-4" : "right-4"
              } text-gray-500 hover:text-gray-700`}
              aria-label={t("customDesign.closeSidebar")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <h2 className="text-xl font-semibold mb-6">
              {t("customDesign.customizeYourDesign")}
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("customDesign.category")}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                  aria-label={t("customDesign.category")}
                >
                  <option value="T-shirt">{t("customDesign.T-shirt")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("customDesign.color")}
                </label>
                <div className="flex">
                  <button
                    onClick={() => setColor("black")}
                    className={`w-8 h-8 rounded-full bg-black  mx-2 ${
                      color === "black" ? "ring-2 ring-offset-2" : ""
                    }`}
                    aria-label={t("customDesign.blackColor")}
                  ></button>
                  <button
                    onClick={() => setColor("white")}
                    mx-2
                    className={`w-8 h-8 rounded-full bg-white border mx-2 border-gray-300 ${
                      color === "white" ? "ring-2 ring-offset-2" : ""
                    }`}
                    aria-label={t("customDesign.whiteColor")}
                  ></button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("customDesign.size")}
                </label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                  aria-label={t("customDesign.size")}
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="2XL">2XL</option>
                  <option value="3XL">3XL</option>
                  <option value="4XL">4XL</option>
                  <option value="5XL">5XL</option>
                </select>
              </div>
              <div>
                <p className="block text-sm font-medium text-gray-700 mb-1">
                  {t("customDesign.uploadDesignFor", { view: translatedView })}
                </p>
                <div className="flex gap-1 items-center">
                  <input
                    id="inputDesign"
                    type="file"
                    accept="image/*"
                    className="hidden w-[100px]"
                    onChange={handleUploadDesign}
                  />
                  <label htmlFor="inputDesign">
                    <Upload className=" inline text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-black cursor-pointer mx-2" />
                    <p className="text-sm font-normal opacity-50 inline ">
                      {fileNames[view]}
                    </p>
                  </label>
                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                {designs[view].image && (
                  <button
                    onClick={handleRemoveDesign}
                    className="mt-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    {t("customDesign.removeDesign")}
                  </button>
                )}
              </div>

              {designs[view].image && (
                <div className="hidden sm:block">
                  <div className="flex mt-4 flex-wrap sm:flex-nowrap gap-2">
                    <button
                      onClick={() => moveDesign("up")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveUp")}
                    >
                      {t("customDesign.moveUp")}
                    </button>
                    <button
                      onClick={() => moveDesign("left")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveLeft")}
                    >
                      {t("customDesign.moveLeft")}
                    </button>
                    <button
                      onClick={() => moveDesign("down")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveDown")}
                    >
                      {t("customDesign.moveDown")}
                    </button>
                    <button
                      onClick={() => moveDesign("right")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveRight")}
                    >
                      {t("customDesign.moveRight")}
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t("customDesign.scale")}
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="200"
                      value={designs[view].scale}
                      onChange={handleScaleChange}
                      className="custom-range w-full"
                      aria-label="Scale Design"
                    />
                    <input
                      type="number"
                      min="20"
                      max="200"
                      value={designs[view].scale}
                      onChange={handleScaleChange}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t("customDesign.rotation")}
                    </label>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={designs[view].rotation}
                      onChange={handleRotationChange}
                      className="custom-range w-full"
                      aria-label="Rotate Design"
                    />
                    <input
                      type="number"
                      min="-180"
                      max="180"
                      value={designs[view].rotation}
                      onChange={handleRotationChange}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </aside>
          <div className="w-full lg:w-2/3 flex flex-col items-center">
            <div className="flex justify-center space-x-2 sm:space-x-4 mb-4">
              <button
                className={`px-2  sm:px-4 py-2 rounded relative ${
                  i18n.language == "ar" ? "ml-2" : "mr-2"
                } ${
                  view === "front"
                    ? "bg-black text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
                onClick={() => handleChangeView("front")}
                aria-label={t("customDesign.viewFront")}
              >
                {t("customDesign.viewFront")}
                <span
                  className={`absolute top-[-5px] ${
                    i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
                  } text-white text-[11px] bg-black px-[2px] rounded-full`}
                >
                  {designs["front"].image != null
                    ? `+${prices["front"]} ${
                        i18n.language === "ar" ? "دم" : "Dh"
                      }`
                    : ""}
                </span>
              </button>
              {category !== "Cap" && (
                <>
                  <button
                    className={`px-2  sm:px-4 py-2 rounded relative ${
                      view === "back"
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => handleChangeView("back")}
                    aria-label={t("customDesign.viewBack")}
                  >
                    {t("customDesign.viewBack")}
                    <span
                      className={`absolute top-[-5px] ${
                        i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
                      } text-white text-[11px] bg-black px-[2px] rounded-full`}
                    >
                      {designs["back"].image != null
                        ? `+${prices["back"]} ${
                            i18n.language === "ar" ? "دم" : "Dh"
                          }`
                        : ""}
                    </span>
                  </button>
                  <button
                    className={`px-2  sm:px-4 py-2 rounded relative ${
                      view === "leftSleeve"
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => handleChangeView("leftSleeve")}
                    aria-label={t("customDesign.viewLeftSleeve")}
                  >
                    {t("customDesign.viewLeftSleeve")}
                    <span
                      className={`absolute top-[-5px] ${
                        i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
                      } text-white text-[11px] bg-black px-[2px] rounded-full`}
                    >
                      {designs["leftSleeve"].image != null
                        ? `+${prices["leftSleeve"]} ${
                            i18n.language === "ar" ? "دم" : "Dh"
                          }`
                        : ""}
                    </span>
                  </button>
                  <button
                    className={`px-2  sm:px-4 py-2 rounded relative ${
                      view === "rightSleeve"
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                    onClick={() => handleChangeView("rightSleeve")}
                    aria-label={t("customDesign.viewRightSleeve")}
                  >
                    {t("customDesign.viewRightSleeve")}
                    <span
                      className={`absolute top-[-5px] ${
                        i18n.language == "ar" ? "left-[-10px]" : "right-[-10px]"
                      } text-white text-[11px] bg-black px-[2px] rounded-full`}
                    >
                      {designs["rightSleeve"].image != null
                        ? `+${prices["rightSleeve"]} ${
                            i18n.language === "ar" ? "دم" : "Dh"
                          }`
                        : ""}
                    </span>
                  </button>
                </>
              )}
            </div>
            <div className="text-center text-sm mb-4">
              <p>{t("customDesign.atLeastOneView")}</p>
            </div>
            <div
              className="relative w-[300px] h-[400px] sm:w-[500px] sm:h-[600px] space-x-[auto]"
              aria-label="Design Preview Section"
            >
              {views.map((viewType) => {
                const currentImage = imageMapping[category][color][viewType];
                return (
                  <div
                    key={viewType}
                    className={`absolute w-full h-full  ${
                      view === viewType ? "block" : "hidden"
                    }`}
                    ref={imageRefs[viewType]}
                  >
                    <LazyLoadImage
                      className="w-full h-full object-cover rounded-lg shadow-lg mx-auto"
                      src={currentImage}
                      alt={`${category} ${color} ${viewType}`}
                      width="auto"
                      height="auto"
                    />
                    <div
                      className={`absolute border-2 border-dashed  ${
                        designs[view].image
                          ? "border-opacity-0"
                          : "border-opacity-50"
                      }                                             
                       ${color === "white" ? "border-black" : "border-white"}`}
                      style={{
                        left: `${currentFrame.x}%`,
                        top: `${currentFrame.y}%`,
                        width: `${currentFrame.width}%`,
                        height: `${currentFrame.height}%`,
                        overflow: "hidden",
                      }}
                    >
                      {designs[viewType].image && (
                        <img
                          src={designs[viewType].image}
                          alt="Design Preview"
                          className="absolute mx-auto "
                          style={{
                            top: `${designs[viewType].y}%`,
                            left: `${designs[viewType].x}%`,
                            width: `${designs[viewType].width}%`,
                            height: `${designs[viewType].height}%`,
                            transform: `rotate(${designs[viewType].rotation}deg)`,
                            cursor: "move",
                          }}
                          onMouseDown={handleMouseDown}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="sm:hidden">
              {designs[view].image && (
                <>
                  <div className=" mt-4 flex flex-wrap sm:flex-nowrap gap-2">
                    <button
                      onClick={() => moveDesign("up")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveUp")}
                    >
                      {t("customDesign.moveUp")}
                    </button>
                    <button
                      onClick={() => moveDesign("left")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveLeft")}
                    >
                      {t("customDesign.moveLeft")}
                    </button>
                    <button
                      onClick={() => moveDesign("down")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveDown")}
                    >
                      {t("customDesign.moveDown")}
                    </button>
                    <button
                      onClick={() => moveDesign("right")}
                      className="px-3 py-2 bg-gray-300 rounded"
                      aria-label={t("customDesign.moveRight")}
                    >
                      {t("customDesign.moveRight")}
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t("customDesign.scale")}
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="200"
                      value={designs[view].scale}
                      onChange={handleScaleChange}
                      className="custom-range w-full"
                      aria-label="Scale Design"
                    />
                    <input
                      type="number"
                      min="20"
                      max="200"
                      value={designs[view].scale}
                      onChange={handleScaleChange}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t("customDesign.rotation")}
                    </label>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={designs[view].rotation}
                      onChange={handleRotationChange}
                      className="custom-range w-full"
                      aria-label="Rotate Design"
                    />
                    <input
                      type="number"
                      min="-180"
                      max="180"
                      value={designs[view].rotation}
                      onChange={handleRotationChange}
                      className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-center w-full mt-8">
              <div
                className={`${
                  totalPrice === baseCapital ? "hidden" : "block"
                }  text-sm font-semibold text-gray-700`}
              >
                <p>
                  {t("customDesign.totalPrice")}:{" "}
                  <span className="text-black">
                    {totalPrice !== baseCapital ? totalPrice : 0}{" "}
                    {i18n.language === "ar" ? "درهم" : "Dh"}{" "}
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-0 text-center">
              <div
                className={`flex items-center ${
                  i18n.language == "ar" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <button
                  onClick={handleSubmit}
                  className="px-6 py-3 bg-black text-white border rounded shadow-lg hover:text-black hover:bg-white focus:outline-none transition-colors duration-200"
                  aria-label={t("customDesign.submitDesign")}
                >
                  {t("customDesign.submitDesign")}
                </button>
                <button
                  onClick={toggleSidebar}
                  className="lg:hidden bg-black text-white p-3 rounded shadow-lg"
                  aria-label={t("customDesign.openSidebar")}
                >
                  <Menu size={24} />
                </button>
              </div>
              {errorSub && (
                <p className="text-red-500 text-sm mt-2">
                  {t("customDesign.noDesignUploaded")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Custom;

