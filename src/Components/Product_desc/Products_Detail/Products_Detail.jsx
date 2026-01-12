import React, { useContext } from "react";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../Breadcrumbs/Breadcrumbs";
import ProductDisplay from "../../../Products/ProductDisplay/ProductDisplay";

const Products_Detail = () => {
  const { all_product } = useContext(SideBarContext);
  const { productId } = useParams();
  const product = all_product.find((e) => e.id === Number(productId));

  return (
    <div>
      <Breadcrumbs product={product} />
      <ProductDisplay product={product} />
    </div>
  );
};

export default Products_Detail;
