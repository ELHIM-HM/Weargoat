// import React from "react";

// const Spinner = () => {
//   return (
//     <div className="relative flex justify-center">
//       {" "}
//       {/* Relative positioning */}
//       <div className="absolute inset-0 flex items-center justify-center h-full w-full">
//         <div
//           className="h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"
//           role="status"
//         >
//           <span className="sr-only">Loading...</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Spinner;

import React from "react";

const Spinner = () => {
  return (
    <div className="flex items-center justify-center mt-14  h-16 ">
      <div
        className="inline-block h-14 w-14 animate-custom-spin rounded-full border-4 border-solid border-current border-r-transparent"
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </div>
  );
};

export default Spinner;
