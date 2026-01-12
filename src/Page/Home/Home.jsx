import React from "react";
import Slider from "../../Components/SlideHome/Slider";
import Category from "../Category_menu/Category";
import Products from "../../Products/Views_Product/Product";
import LeftBar from "../../Components/LeftBar/LeftBar";


const Home = () => {
  return (
    <>
      <LeftBar />
      <Slider />
      <Category />
      <Products />
    </>
  );
};

export default Home;
