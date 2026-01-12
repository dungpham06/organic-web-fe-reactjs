import React, { useContext } from "react";
import "./ShopCategory.scss";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import Item from "../../Item/Item";

const ShopCategory = (props) => {
  const { all_products_items_ } = useContext(SideBarContext);
  return (
    <div className="ShopDetail">
      <p>
        <span>showing 1-12</span> out of 36 products
      </p>
      <div className="ShopDetail-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
      </div>
      <div className="shopCategory-sort">Sort by DROPWDOWN ICOn</div>

      <div className="shopCategory-ListItems">
        {all_products_items_.map((item, i) => {
          if ((props.category = item.category)) {
            <Item
              className="item_Display"
              key={i}
              id={item.id}
              image={item.image}
              name={item.name}
              title={item.title}
              price={item.price}
            />;
          } else {
            return null;
          }
        })}
      </div>
    </div>
  );
};

export default ShopCategory;
