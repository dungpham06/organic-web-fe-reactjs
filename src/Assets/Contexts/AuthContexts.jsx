import { createContext, useEffect, useState } from "react";
import all_product from "../all_products";

export const SideBarContext = createContext();

const SideBarProvider = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [isShowPassWord, setIsShowPassWord] = useState(false);
  const [productId, setProductId] = useState(null);
  // const [cartItems, setCartItems] = useState({});

  const [itemCart, setItemCart] = useState(() => {
    const jsonData = localStorage.getItem("Category");
    return jsonData ? JSON.parse(jsonData) : [];
  });

  useEffect(() => {
    localStorage.setItem("Category", JSON.stringify(itemCart));
  }, [itemCart]);
  console.log("Item Cart:", itemCart);

  const addToCartItems = (itemId) => {
    if (!itemCart[itemId]) {
      setItemCart((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setItemCart((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const reduceFromCartItems = (itemId) => {
    setItemCart((prev) => {
      if (prev[itemId] > 0) {
        return { ...prev, [itemId]: prev[itemId] - 1 };
      }
      return prev;
    });
  };

  const removeFromCartItems = (itemId) => {
    setItemCart((prev) => {
      const { [itemId]: _, ...rest } = prev; // Xóa item khỏi giỏ hàng
      return rest; // Trả về giỏ hàng đã được cập nhật
    });
  };

  useEffect(() => {
    console.log("Số lượng Item đang chọn là:", itemCart);
  }, [itemCart]);

  const getTotalAmount = () => {
    let totalAmount = 0;
    for (const itemId in itemCart) {
      if (itemCart[itemId] > 0) {
        let itemInfo = all_product.find(
          (product) => product.id === Number(itemId)
        );

        if (itemInfo) {
          totalAmount += itemInfo.price * itemCart[itemId];
        } else {
          console.log(`Product not found for ID: ${itemId}`);
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    return Object.values(itemCart).reduce((total, quantity) => {
      return total + (quantity > 0 ? quantity : 0);
    }, 0);
  };

  console.log("All_product:", all_product);

  const contextValue = {
    isOpen,
    setIsOpen,
    active,
    setActive,
    isLogin,
    setIsLogin,
    isRegister,
    setIsRegister,
    isShowPassWord,
    setIsShowPassWord,
    all_product,
    itemCart,
    addToCartItems,
    reduceFromCartItems,
    removeFromCartItems,
    getTotalCartItems,
    getTotalAmount,
    productId,
    setProductId,
  };

  return (
    <SideBarContext.Provider value={contextValue}>
      {props.children}
    </SideBarContext.Provider>
  );
};

export default SideBarProvider;
