import React, { useContext } from "react";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";

import Login from "../Signin/Login/Login";
import whislist from "../SideBar/Whislist/whislist";
import Cart from "../SideBar/Cart/Cart";
import SignIn from "../SideBar/Signin/SignIn";
import "./LeftBar.scss";

const LeftBar = () => {
  const { isOpen, setIsOpen, active } = useContext(SideBarContext);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      {isOpen ? <div className="overLay"></div> : ""}
      <div className={`sideBar ${isOpen ? "slideSideBar" : ""}`}>
        {isOpen && (
          <div className="CloseSideBar overLay" onClick={handleToggle}>
            <i class="fa-solid fa-circle-xmark"></i>
          </div>
        )}
        {/*Toan tử 3 ngôi*/}
        {active === "login" ? (
          <SignIn />
        ) : active === "whislist" ? (
          <whislist />
        ) : active === "cart" ? (
          <Cart />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default LeftBar;
