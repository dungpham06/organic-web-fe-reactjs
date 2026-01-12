import React, { useContext, useState } from "react";
import { Assets } from "../../Assets/Assets";
import "./ProductDisplay.scss";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";

const ProductDisplay = (props) => {
  const { addToCartItems, isOpen, setIsOpen, active, setActive } =
    useContext(SideBarContext);
  const { product } = props;
  const [quantity, setQuantity] = useState(0);

  const handleQuantityChange = (e) => {
    const value = Math.max(1, parseInt(e.target.value));
    setQuantity(value);
  };

  const openCart = () => {
    setIsOpen(true);
    setActive("Cart");
  };

  return (
    <div className="productdisplay end_maxWidth">
      <div className="productDisplay_right">
        <h2>{product.name}</h2>

        <div className="productDisplay_2">
          <div className="productDisplay_right-star">
            <img src={Assets.star} alt="" />
            <img src={Assets.star} alt="" />
            <img src={Assets.star} alt="" />
            <img src={Assets.star} alt="" />
            <img src={Assets.star} alt="" />
          </div>
          <hr />
          <div className="to_Wishlist">
            <i class="fa-regular fa-heart"></i>
            <span> Add to Wishlist</span>
          </div>
        </div>
      </div>

      <div className="productDiplay_left">
        <div className="product_display_img_list">
          <img src={product.image} alt="" />
        </div>

        <div className="product_display_desc">
          <p>${product.price}</p>
          <h3>GET IT TODAY</h3>

          <div className="pickup">
            <i class="fa-solid fa-house-user"></i>
            <span>Pickup:</span> Preston Inglewood, Maine 98380
          </div>

          <div className="freeship">
            <i class="fa-solid fa-truck-arrow-right"></i>
            <span>Shipping: </span> Unavailable in Your Area
          </div>

          <div className="addToCart">
            <div className="quantity-wrap-container">
              <div className="quantity-wrap">
                <button
                  type="button"
                  className="btn"
                  data-type="cong"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  +
                </button>
                <input
                  className="input_quantity"
                  value={quantity}
                  onChange={handleQuantityChange}
                />
                <button
                  type="button"
                  className="btn"
                  data-type="tru"
                  onClick={() => setQuantity((prev) => (prev > 0 ? prev - 1 : 0))}
                >
                  -
                </button>
              </div>

              <div
                className="add_To_Cart"
                onClick={() => addToCartItems(product.id, quantity)}
              >
                <button type="add" className="add_Cart">
                  Add To Cart
                </button>
              </div>
            </div>

            <div className="productDisplay_headline">
              <h2>Or</h2>
            </div>
            <div className="buynow">
              <button type="buy" className="buynow">
                <i class="fa-solid fa-money-check"></i> <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
