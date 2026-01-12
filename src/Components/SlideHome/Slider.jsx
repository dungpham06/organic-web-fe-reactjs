import React from "react";
import Slider from "react-slick";
import { Assets } from "../../Assets/Assets";
import "./Slider.scss";

const SliderHome = () => {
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
    // arrows: true,
  };

  return (
    <div className="end_maxWidth">
      <div className="homeSlider_Container">
        <Slider {...settings} className="homeSlider">
          <div className="items">
            <img src={Assets.banner_4} alt="" />
          </div>
          <div className="items">
            <img src={Assets.banner_5} alt="" />
          </div>
          <div className="items">
            <img src={Assets.banner_4} alt="" />
          </div>
          <div className="items">
            <img src={Assets.banner_5} alt="" />
          </div>
        </Slider>
      </div>
    </div>
  );
};

export default SliderHome;
