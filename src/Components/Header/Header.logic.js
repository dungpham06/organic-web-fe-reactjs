import { useContext, useState, useEffect } from "react";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";

export const useHeaderLogic = () => {
  const { setIsOpen, setActive, getTotalCartItems } = useContext(SideBarContext);

  const [scrollingDown, setScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollingDown(currentScrollY > lastScrollY && currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return {
    scrollingDown,
    setIsOpen,
    setActive,
    getTotalCartItems
  };
};
