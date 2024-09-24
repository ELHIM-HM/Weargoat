import { useNavigate, useParams } from "react-router-dom";
import { scroller } from "react-scroll";

const useScrollToSection = () => {
  const navigate = useNavigate();
  const { lng } = useParams();

  const scrollToSection = (
    page,
    elementName,
    duration = 800,
    offset = -100
  ) => {
    navigate(`/${lng}/${page}`);
    if (elementName) {
      setTimeout(() => {
        scroller.scrollTo(elementName, {
          duration: duration,
          delay: 0,
          smooth: "easeInOutQuart",
          offset: offset,
        });
      }, 100);
    }
  };

  // Use useEffect to wait for navigation to complete

  return { scrollToSection };
};

export default useScrollToSection;
