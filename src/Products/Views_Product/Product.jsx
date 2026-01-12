import React, { useContext } from "react";
import Item from "../../Components/Item/Item";
import { Assets, Cate_Featured, newPost } from "../../Assets/Assets";
import product_Selling from "../../Assets/product_selling";
import product_Selling_2 from "../../Assets/product_selling_2";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";
import "./Product.scss";
import "./tooltip.css"

const Products = () => {
  const {
    itemCart,
    addToCartItems,
    reduceFromCartItems,
    setIsOpen,
    setActive,
    setProductId,
  } = useContext(SideBarContext);

  return (
    <>
      <div className="end_maxWidth">
        <div className="Container_Banner">
          <div className="Container_Banner_Left">
            {/* Item_Banner_1 */}
            <div className="Banner_1">
              <img src={Assets.images_3} alt="" />
              <div className="Content_Banner_1">
                <div className="Content_Inner">
                  Save 15% <br />
                  on <span style={{ color: "#da7c03ff" }}>Organe</span>
                  <br />
                  juice
                  <p>100% Naturals</p>
                </div>
              </div>
            </div>
            {/* End */}
            {/* Start */}
            <div className="Banner_2">
              <h2>Deal of the day</h2>
              <img src={Assets.images_4} alt="" />
              <div className="Content_Banner_2">
                <div className="Content_Inner_2">
                  <span style={{ color: "#666666" }}>Fruit & Veggies</span>
                  <p>Fresh Organes (for juice) 1kg</p>
                </div>
              </div>
            </div>
            {/* End */}

            {/* Item_Banner_3 */}
            <div className="Banner_3">
              <img src={Assets.images_5} alt="" />
              <div className="Content_Banner_3">
                <div className="Content_Inner_3">
                  coconut <br />
                  on <span style={{ color: "#39A3E2" }}>shipping</span>
                  <br />
                  free
                  <button className="btn_banner_3">
                    Explore Now <i class="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
            {/* End */}



            {/* Start Banner_4 */}
            <div className="Banner_4">
              <div className="Items_1_Banner_4 B4R">
                {/* start Item1 */}
                <div className="Item1_Banner_4 IT1B4R">
                  <div className="icon_Banner_4">
                    <i
                      style={{ color: "#F69946", fontSize: "42px" }}
                      class="fa-solid fa-truck-fast"
                    ></i>
                  </div>

                  <div className="content_Banne_4">
                    <h1
                      style={{
                        fontSize: "20px",
                        color: "#96b416",
                        fontWeight: "500",
                        fontFamily: "'Dosis', sans-serif",
                      }}
                    >
                      Free shipping <br />
                    </h1>
                    <p>Free shipping on Us</p>
                  </div>
                </div>
                {/* end */}
              </div>
              <div className="Items_2_Banner_4 B4R">
                {/* start Item1 */}
                <div className="Item2_Banner_4 IT1B4R">
                  <div className="icon_Banner_4">
                    <i
                      style={{ color: "#F69946", fontSize: "42px" }}
                      class="fa-regular fa-clock"
                    ></i>
                  </div>

                  <div className="content_Banne_4">
                    <h1
                      style={{
                        fontSize: "20px",
                        color: "#96b416",
                        fontWeight: "500",
                        fontFamily: "'Dosis', sans-serif",
                      }}
                    >
                      Money Returns <br />
                    </h1>
                    <p>Return Within 30 Days </p>
                  </div>
                </div>
                {/* end */}
              </div>

              {/* START */}
              <div className="Items_3_Banner_4 B4R">
                {/* start Item1 */}
                <div className="Item3_Banner_4 IT1B4R">
                  <div className="icon_Banner_4">
                    <i
                      style={{ color: "#F69946", fontSize: "42px" }}
                      class="fa-regular fa-star"
                    ></i>
                  </div>

                  <div className="content_Banne_4">
                    <h1
                      style={{
                        fontSize: "20px",
                        color: "#96b416",
                        fontWeight: "500",
                        fontFamily: "'Dosis', sans-serif",
                      }}
                    >
                      Secure Payment <br />
                    </h1>
                    <p>Safe & Secure Payment </p>
                  </div>
                </div>
              </div>
              {/* END */}

              <div className="Items_4_Banner_4 B4R">
                {/* start Item1 */}
                <div className="Item4_Banner_4 IT1B4R">
                  <div className="icon_Banner_4">
                    <i
                      style={{ color: "#F69946", fontSize: "42px" }}
                      class="fa-regular fa-heart"
                    ></i>
                  </div>

                  <div className="content_Banne_4">
                    <h1
                      style={{
                        fontSize: "20px",
                        color: "#96b416",
                        fontWeight: "500",
                        fontFamily: "'Dosis', sans-serif",
                      }}
                    >
                      Support 24/7 <br />
                    </h1>
                    <p>Contact 24 Hours Day </p>
                  </div>
                </div>
              </div>
              {/* END */}
            </div>

            {/* START Banner_5 */}
            <div className="Banner_5">
              <img src={Assets.images_6} alt="" />
              <div className="Content_Banner_5">
                <div className="Content_Inner_5">
                  <span
                    style={{
                      color: "#666666",
                      fontSize: "32px",
                      textAlign: "center",
                      fontWeight: "700",
                      fontFamily: "Dosis",
                    }}
                  >
                    Rich juice Buy 1 Get 1{" "}
                  </span>
                  <p
                    style={{
                      color: "red",
                      fontSize: "26px",
                      margin: "0",
                      marginTop: "10px",
                    }}
                  >
                    Free
                  </p>

                  <p
                    style={{
                      color: "black",
                      fontSize: "20px",
                      margin: "0",
                      marginTop: "10px",
                    }}
                  >
                    100% Naturals
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="products_right">
            <div className="title1_products_right">
              <div className="title">
                <span
                  style={{
                    color: "#F69946",
                    backgroundColor: "#F6994633",
                    fontSize: "12px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  we love them
                </span>
                <div className="headline">
                  <h2>Top selling products</h2>
                </div>
              </div>
            </div>

            {/* Start Products list items */}
            <div className="Products_List_Items">
              <div className="List_Items">
                <div className="items">
                  {product_Selling.map((item, i) => {
                    return (
                      <div className="item ">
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
                            <i class=".fa-icon fa-solid fa-cart-plus"></i>
                          </div>
                        </div>

                        <div className="footer-product">
                          <ul className="ul-footer-product">
                            <li className="li-footer-product ">
                              <a href="/#" tooltip="wishlist">
                                <i class="fa-regular fa-heart icon"></i>
                              </a>
                              <a href="/#" tooltip="compare">
                                <i class="fa-solid fa-code-compare"></i>
                              </a>

                              <a
                                href="/#"
                                tooltip="view"
                                onClick={() =>
                                  setIsOpen(true) &
                                  setActive("view") &
                                  setProductId(item.id)
                                }
                              >
                                <i class="fa-regular fa-eye"></i>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* start banner 2 */}
            <div className="banner_2">
              <img src={Assets.banner2} alt="banner2" />
              <div className="context_banner_2">
                <h3>Start your day with tasty organic veggies</h3>
                <button className="btn_banner_2">Start Shopping Now!</button>
              </div>
            </div>

            <div>
              <div className="title2_products_right">
                <div className="title">
                  <span
                    style={{
                      color: "#F69946",
                      backgroundColor: "#F6994633",
                      fontSize: "12px",
                      fontWeight: "600",
                      textTransform: "uppercase",
                    }}
                  >
                    we love them
                  </span>
                  <div className="headline">
                    <h2>xstore elementor grocery market demo</h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Start Products_menuItems */}
            {/* Start Products list items */}
            <div className="Products_List_Items">
              <div className="List_Items_2">
                <div className="items">
                  {product_Selling_2.map((item, i) => {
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

                        <div className="footer-product">
                          <ul className="ul-footer-product">
                            <li className="li-footer-product ">
                              <a href="/#" tooltip="wishlist">
                                <i class="fa-regular fa-heart icon"></i>
                              </a>
                              <a href="/#" tooltip="compare">
                                <i class="fa-solid fa-code-compare"></i>
                              </a>

                              <a
                                href="/#"
                                tooltip="view"
                                onClick={() =>
                                  setIsOpen(true) &
                                  setActive("view") &
                                  setProductId(item.id)
                                }
                              >
                                <i class="fa-regular fa-eye"></i>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="Products_Feature">
              <div className="title">
                <span
                  style={{
                    color: "#F69946",
                    backgroundColor: "#F6994633",
                    fontSize: "12px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  we love them
                </span>
                <div className="headline">
                  <h2>featured Categories</h2>
                </div>
              </div>
              <div className="contents">
                <div className="item">
                  {Cate_Featured.map((item, index) => {
                    return (
                      <div className="item_Container">
                        <img src={item.image} alt="img1" />
                        <h4>{item.name}</h4>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* New Post */}
            <div className="Products_NewPost">
              <div className="title_newPost">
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
                  See what's new
                </span>
                <div className="headline_newPost">
                  <h2>latest news</h2>
                </div>
              </div>

              <div className="menuItems_newPost">
                <div className="item">
                  {newPost.map((item, i) => {
                    return (
                      <div className="item_Container">
                        <img src={item.image} alt="img1" />
                        <h4>{item.name}</h4>
                        <span>{item.desc}</span>
                        {/* <p>{item.id}</p> */}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            {/* Shop by brands */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
