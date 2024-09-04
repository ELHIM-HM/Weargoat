import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearAll,
  setCategory,
  setCollections,
} from "../../../../Admin/api/productSlice";
import useScrollToSection from "../../../../Hooks/useScrollToSection";

// Custom Hook to Get Screen Width
const useScreenWidth = () => {
  const [width, setWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    // Clean up event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
};

// Component to Display List of Links
const ListOfLink = ({ title, links, left = false, id }) => {
  const width = useScreenWidth();
  const isSmallScreen = width < 1024;
  const dispatch = useDispatch();
  const { scrollToSection } = useScrollToSection();

  const handleLinkClick = (page, element, value) => {
    if (id === "Categories") {
      dispatch(clearAll());
      dispatch(setCategory(value));
      scrollToSection(page, element);
    } else if (id === "Collections") {
      dispatch(clearAll());
      dispatch(setCollections(value));
      scrollToSection(page, element);
    } else if (id === "Pages") {
      scrollToSection(page, element);
    } else if (id === "Resources") scrollToSection(page, element);
  };

  return (
    <div className="flex flex-col gap-2">
      <h2
        className={`font-semibold text-lg mb-2 ${
          isSmallScreen && left ? "self-end w-20" : ""
        } lg:self-end lg:w-20`}
      >
        {title}
      </h2>
      {links.map((link, index) => (
        <div
          key={index}
          className={`text-[#808080] hover:text-gray-800 cursor-pointer ${
            isSmallScreen && left ? "self-end w-20" : ""
          } lg:self-end lg:w-20`}
          onClick={() => handleLinkClick(link.page, link.element, link.value)}
          aria-label={link.name}
        >
          {link.name}
        </div>
      ))}
    </div>
  );
};

export default ListOfLink;
