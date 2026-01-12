import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import "./Cart.scss";


const Cart = () => {
  const {
    all_product,
    itemCart,
    getTotalAmount,
    addToCartItems,
    reduceFromCartItems,
  } = useContext(SideBarContext);
  return (
    <div className="Cart_Container">
      <div className="Cart_From">
        <div className="Layout">
          <div className="head">
            <Link to="CartDetail">
              <span>
                <i class="fa-solid fa-cart-plus"></i>
              </span>
            </Link>
            <h2>CART</h2>
          </div>
          <div className="contents">
            {all_product.map((item, i) => {
              if (itemCart[item.id] > 0) {
                return (
                  <div className="item">
                    <div className="item_cart_product">
                      <img src={item.image} alt="" />
                    </div>

                    <div className="item_cart_display">
                      <div className="item-product-title">
                        <h4>{item.name}</h4>
                      </div>
                      <div className="descr-box">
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
                        </div>

                        <div className="total_price">
                          <span>
                            x <br />
                            <p>${item.price * itemCart[item.id]}</p>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="total_CartItem">
            <div className="subtotal_Cart">
              <span>Subtotal:</span>
              <p>${getTotalAmount()}</p>
            </div>

            <div className="btn_subtotal_Cart">
              <Link to="CartDetail">
                <button className="view_cart"> View Cart</button>
              </Link>

              <button className="Checkout"> Checkout </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
