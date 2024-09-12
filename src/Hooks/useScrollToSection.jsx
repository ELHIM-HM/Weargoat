import { useNavigate } from "react-router-dom";
import { scroller } from "react-scroll";

const useScrollToSection = () => {
  const navigate = useNavigate();

  const scrollToSection = (page, elementName) => {
     navigate(page);
    if (elementName) {
      setTimeout(() => {
        scroller.scrollTo(elementName, {
          duration: 800,
          delay: 0,
          smooth: "easeInOutQuart",
          offset: -100,
        });
      }, 100);
    }
  };

  return { scrollToSection };
};

export default useScrollToSection;
