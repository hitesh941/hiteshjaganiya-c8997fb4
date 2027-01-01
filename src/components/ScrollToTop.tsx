import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Opens every new page from the top. Links with a #section go to that section,
// and the browser's Back button still returns to where the reader was.
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" as ScrollBehavior });
      return;
    }
    if (navigationType !== "POP") window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollToTop;
