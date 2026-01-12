import React from "react";
import product_Category from "../../Assets/Category";
import Slider from "react-slick";
import Item from "../../Components/Item/Item";
import "./Category.scss"

const Category = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    autoplay: true,
    Speed: 2000,
    autoplaySpeed: 2000,
  };

  return (
    <div className="category_Container">
      <div className="category_item end_maxWidth">
        {/* <Slider {...settings}> */}
        {product_Category.map((item, i) => {
          return (
            <Item
              className="item_Display"
              key={i}
              id={item.id}
              image={item.image}
              title={item.title}
              name={item.name}
            />
          );
        })}
        {/* </Slider> */}
      </div>
    </div>
  );
};

export default Category;


