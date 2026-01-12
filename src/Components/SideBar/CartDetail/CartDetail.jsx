import React, { useContext } from "react";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import "./CartDetail.scss"


const CartDetail = () => {
  const { all_product, itemCart, addToCartItems, reduceFromCartItems, removeFromCartItems, getTotalAmount } = useContext(SideBarContext)
  return (
    <div className="end_maxWidth">
      <div className="Check_Out_Cart">
        <div className="title">
          <h2>Check Out</h2>
        </div>
        <div className="layOut_Cart">
          <div className="layOut_Cart_info">
            <div className="cart-items-title">
              <p>Product</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
            </div>

            <br />
            {all_product.map((item, i) => {
              if (itemCart[item.id] > 0) {
                return (
                  <div className="item">
                    <div className="product">
                      <img src={item.image} alt="" />
                      <h4>{item.name}</h4>
                    </div>
                    <p>${item.price}</p>
                    <div className="quantity_cart_items">
                      <div className=" quantity_cart_wrap  ">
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
                    {/* <p>{itemCart[item.id]}</p> */}
                    <p>${item.price * itemCart[item.id]}</p>
                    <i
                      onClick={() => removeFromCartItems(item.id)}
                      class="fa-solid fa-xmark"
                    ></i>
                  </div>
                );
              }
              return null;
            })}
          </div>
          <div className="LayOut_CheckOut">
            <h2>
              Cart Total
              <hr />
            </h2>
            <div className="cart_Total">
              <div className="cart_Total_title">
                <div className="subTotal">
                  <span>SubTotal:</span>
                  <p>{getTotalAmount()}</p>
                </div>
                <div className="total">
                  <p>TOTAL:</p>
                  <p>${getTotalAmount()}</p>
                </div>
              </div>

              <div className="btn_CheckOut">
                <button className="ProceedCheckOut">Proceed To Checkout</button>
                <button className="Continue Shopping">Continue Shopping</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDetail;
