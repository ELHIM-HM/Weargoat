import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import NProgress from "nprogress";
import { addLoadedPage } from "../Admin/api/loadingSlice";
import useScrollToSection from "./useScrollToSection";

const usePageNavigation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { preLoadedPages } = useSelector((state) => state.loading);
  const { scrollToSection } = useScrollToSection();
  const {lng} = useParams()

  const handleNavigation = async (page, componentLoader, product = null) => {
    if (preLoadedPages[page]) {
      navigate(`/${lng}/${page}`);
      return;
    }

    try {
      NProgress.start();
      await componentLoader();
      dispatch(addLoadedPage(page));
      NProgress.done();
      if (product) {
        navigate(`/${lng}/${page}`, { state: { product } });
      } else {
        navigate(`/${lng}/${page}`);
      }
    } catch (error) {
      NProgress.done(); // Make sure NProgress stops on error
      console.error(`Error loading page: ${page}`, error);
    }
  };

  const handleScroll = async (page, element, componentLoader) => {
    if (preLoadedPages[page]) {
      scrollToSection(page, element);
      return;
    }

    try {
      NProgress.start();
      await componentLoader();
      dispatch(addLoadedPage(page));
      NProgress.done();
      scrollToSection(page, element);
    } catch (error) {
      NProgress.done(); // Make sure NProgress stops on error
      console.error(`Error loading page: ${page}`, error);
    }
  };

  return { handleNavigation, handleScroll };
};

export default usePageNavigation;
