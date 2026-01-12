import React from "react";
import "./Item.scss";
import { Link } from "react-router-dom";

const Item = (props) => {
  const handleScroolToTop = () => {
    window.scrollTo(0, 0);
  };
  return (
    <div className="item_Container" onClick={handleScroolToTop}>
      <Link to={`/product/${props.id}`}>
        <img src={props.image} alt="" />
      </Link>
      <h2>{props.title}</h2>
      <span>{props.name}</span>
      <p>{props.price}</p>
    </div>
  );
};

export default Item;
