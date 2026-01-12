import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Assets } from "../../Assets/Assets";
import "./Header.css";
import SelectDrop from "../SelectDrop/SelectDrop";
import { useHeaderLogic } from "./Header.logic";
import Navbar from "../Navbar/Navbar";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";

const Header = () => {
  const { setIsOpen, setActive, getTotalCartItems } =
    useContext(SideBarContext);

  return (
    <>
      <header>
        <div className="container-fluid-header">
          <div className="header-container">
            <div id="logo" className="logo-container">
              <Link to="/">
                <img src={Assets.Logo} alt="logo" />
              </Link>
            </div>

            {/* headeSearch start here */}
            <div className="headerSearch-Container">
              <div className="headerSearch">
                {/* All Catrgories <i class="fa-solid fa-chevron-down"> </i> */}
                <SelectDrop />
              </div>
              <div className="search">
                <input type="text" placeholder="Search for items..." />
                <div className="iconSearch">
                  <i class="fa-solid fa-magnifying-glass"></i>
                </div>
              </div>
            </div>
            {/* headeSearch end */}

            {/* header Icon start here */}
            <div class="head-right">
              <ul class="head-right-menu">
                <li
                  className="Login"
                  onClick={() => (
                    setIsOpen(true), setActive("login"), console.log("CLICKED")
                  )}
                >
                  <i class="fa-solid fa-user"></i>
                  <a href="#">SIGN IN</a>
                </li>
                <li className="whislist" onClick={() => (setIsOpen(true), setActive("whislist"), console.log("CLICKED"))}>
                  <i class="fa-solid fa-heart"></i>
                  <a href="#">Wishlist</a>
                  <div className="whislist-view">0</div>
                </li>


                <li
                  className="cart"
                  onClick={() => (
                    setIsOpen(true), setActive("cart"), console.log("CLICKED")
                  )}
                >

                  <i class="fa-solid fa-cart-shopping"></i>
                  <a href="#">Cart</a>
                  <div className="cart-count">{getTotalCartItems()}</div>
                </li>
              </ul>
            </div>
            {/* End */}
          </div>
        </div>
      </header>

      <Navbar />
    </>
  );
};

export default Header;
