import React, { useContext } from "react";
import { Assets } from "../../../Assets/Assets";
import all_product from "../../../Assets/all_products";
import { Link } from "react-router-dom";
import Cart from "../../SideBar/Cart/Cart";
import Item from "../../Item/Item";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import "./Shop.scss"

const Shop = () => {
  const { itemCart, addToCartItems, reduceFromCartItems } =
    useContext(SideBarContext);
  return (
    <div className="end_maxWidth">
      <div className="Shop_Container">
        <div className="banner_shop">
          <div className="layout_img">
            <img
              src={Assets.bannerShop}
              className="banner_Shop"
              alt="bannerShop"
            />
          </div>
          <div className="contents">
            <h2>Free shipping on $299</h2>
            <p>Make your online shop easier with out mobile app</p>
            <button className="btn_banner_2">
              Read More <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="Category">
          <div className="Layout_Left">
            {/* Item_Banner_1 */}
            <div className="Banner_1">
              <img src={Assets.images_3} alt="" />
              <div className="Content_Banner_1">
                <div className="Content_Inner">
                  Save 15% <br />
                  on <span style={{ color: "#69946" }}>Organe</span>
                  <br />
                  juice
                  <p>100% Naturals</p>
                </div>
              </div>
            </div>
          </div>

          <div className="Layout_Right">
            <div className="Container">
              <div className="items">
                {all_product.map((item, i) => {
                  return (
                    <div className="item">
                      <Item
                        className="item_Display"
                        key={i}
                        id={item.id}
                        image={item.image}
                        title={item.title}
                        name={item.name}
                        price={item.price}
                      />

                      <div className="quantity_cart_items">
                        <div className="quantity-wrap">
                          <button
                            type="button"
                            className="btn"
                            data-type="cong"
                            onClick={() => addToCartItems(item.id)}
                          >
                            +
                          </button>
                          <input
                            className="input_quantity"
                            value={itemCart[item.id]}
                            data-price="0"
                          />
                          <button
                            type="button"
                            className="btn"
                            data-type="tru"
                            onClick={() => reduceFromCartItems(item.id)}
                          >
                            -
                          </button>
                        </div>

                        <div
                          className="Cart"
                          onClick={() => {
                            addToCartItems(item.id);
                          }}
                        >
                          <i class="fa-solid fa-cart-plus"></i>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
