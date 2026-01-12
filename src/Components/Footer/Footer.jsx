import React from "react";
import { items_Brands } from "../../Assets/Assets";
import "./Footer.scss";

const Footer = () => {
  return (
    <div className="Footer_Container">
      <div className="Brands">
        <div className="title_Brands">
          <span
            style={{
              color: "#F69946",
              backgroundColor: "#F6994633",
              fontSize: "12px",
              fontWeight: "600",
              textTransform: "uppercase",
              padding: "6px 10px",
            }}
          >
            we love them
          </span>
          <div className="headline_newPost">
            <h2>shop by brands</h2>
          </div>
        </div>

        <div className="menuItems_Brands ">
          <div className="item end_maxWidth">
            {items_Brands.map((item, index) => {
              return (
                <div className="item_Container">
                  <img src={item.image} alt="img1" />
                  <h4>{item.name}</h4>
                  <span>{item.desc}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="Container_List">
        <div className="Cotainer end_maxWidth">
          <div className="list1">
            <div className="title-holder">
              <h2>ALL POLICY</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <a href="">Return Policy</a>
                </li>
                <li>
                  <a href="">Return Policy</a>
                </li>
                <li>
                  <a href="">Exchange Policy</a>
                </li>
                <li>
                  <a href="">Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>

          {/* list 2 */}
          <div className="list1">
            <div className="title-holder">
              <h2>need help</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <a href="">FAQs</a>
                </li>
                <li>
                  <a href="">Customer Care</a>
                </li>
                <li>
                  <a href="">Became a seller</a>
                </li>
                <li>
                  <a href="">Support center</a>
                </li>
              </ul>
            </div>
          </div>

          {/* List 3 */}
          {/* list 2 */}
          <div className="list1">
            <div className="title-holder">
              <h2>Company</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <a href="">About us </a>
                </li>
                <li>
                  <a href="">delivery information</a>
                </li>
                <li>
                  <a href="">Your careers</a>
                </li>
                <li>
                  <a href="">terms & conditions</a>
                </li>
              </ul>
            </div>
          </div>

          {/* list 5 */}
          <div className="list1">
            <div className="title-holder">
              <h2>corporate</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <a href="">affiliate program</a>
                </li>
                <li>
                  <a href="">accessibility</a>
                </li>
                <li>
                  <a href="">promotions</a>
                </li>
                <li>
                  <a href="">xStore business</a>
                </li>
              </ul>
            </div>
          </div>

          {/* list 6 */}
          <div className="list1">
            <div className="title-holder">
              <h2>corporate</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <a href="">affiliate program</a>
                </li>
                <li>
                  <a href="">accessibility</a>
                </li>
                <li>
                  <a href="">promotions</a>
                </li>
                <li>
                  <a href="">xStore business</a>
                </li>
              </ul>
            </div>
          </div>

          {/* list 6 */}
          <div className="list1">
            <div className="title-holder">
              <h2>stay connected</h2>
            </div>

            <div className="menu">
              <ul>
                <li>
                  <i class="fa-solid fa-phone-volume"></i>
                  <a href="">+254 1888 344 56809 </a>
                </li>
                <li>
                  <i class="fa-solid fa-phone-volume"></i>
                  <a href="">+254 1888 333 55550 </a>
                </li>
                <li>
                  <i class="fa-solid fa-envelope"></i>
                  <a href="">information@xStore.com </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Container payment */}
      <div className="Container_Paypal">
        <div className="Payments">
          <div className="pay">
            <div className="title">
              <h2>payment options</h2>
            </div>

            <div className="icon">
              <i class="fa-brands fa-cc-paypal"></i>
              <i class="fa-brands fa-cc-discover"></i>
              <i class="fa-brands fa-apple-pay"></i>
              <i class="fa-solid fa-money-bill"></i>
            </div>
          </div>

          <div className="icon">
            <div className="title">
              <h2>dowload app</h2>
            </div>

            <div className="icon">
              <i class="fa-brands fa-windows"></i>
              <i class="fa-brands fa-google-pay"></i>
              <i class="fa-brands fa-app-store-ios"></i>
            </div>
          </div>

          <div className="social_media">
            <div className="title">
              <h2>social media</h2>
            </div>

            <div className="icon icon_social">
              <i class="fa-brands fa-facebook-f"></i>
              <i class="fa-brands fa-x-twitter"></i>
              <i class="fa-brands fa-instagram"></i>
              <i class="fa-brands fa-linkedin-in"></i>
              <i class="fa-brands fa-youtube"></i>
              <i class="fa-brands fa-telegram"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="coppyright">
        Copyright © 2024 <a href="">XS Store theme</a> Created by 8theme –
        <a href="">WordPress WooCommerce themes</a>
      </div>
    </div>
  );
};

export default Footer;
