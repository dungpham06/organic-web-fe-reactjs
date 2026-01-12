import React from "react";
import "./Navbar.css";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="contaier-navbar">
      <div className="container-fliud">
        <div className="container-fliud-1">
          <div className=" part1">
            <Button>
              <i class="fa-solid fa-grip-lines"></i>
              All Categories
              <i class="fa-solid fa-chevron-down"></i>
            </Button>
          </div>

          <div className=" part2">
            <nav className="list">
              <ul className="item">
                <li className="items">
                  <Button>
                    <Link to="/">
                      <i class="fa-solid fa-house"></i> Home
                    </Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="elements">ELEMENTS</Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="shop">SHOP</Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="about">ABOUT US</Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="items">BOLG</Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="contact">CONTACTS</Link>
                  </Button>
                </li>
                <li className="items">
                  <Button>
                    <Link to="buy theme">BUY THEME</Link>
                  </Button>
                </li>
              </ul>
            </nav>
          </div>

          <div className=" part3">
            <div className="phone">
              <i class="fa-solid fa-phone">
                <span> Call +33 083 76 84</span>
              </i>
            </div>
            <div className="iconSocial">
              <i class="fa-brands fa-facebook-f"></i>
              <i class="fa-brands fa-x-twitter"></i>
              <i class="fa-brands fa-instagram"></i>
              <i class="fa-brands fa-telegram"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
