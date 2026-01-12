import { useEffect, useRef, useState } from "react";
import "./SelectDrop.css";

const SelectDrop = () => {
  const [isOpenSelect, setisOpenSelect] = useState(false);

  const dropdown = useRef(null);

  const openSelect = () => {
    setisOpenSelect(!isOpenSelect);
  };

  useEffect(() => {
    const handlClickOutside = (event) => {
      if (dropdown.current && !dropdown.current.contains(event.target)) {
        setisOpenSelect(false);
      }
    };

    document.addEventListener("mousedown", handlClickOutside);
    return () => document.removeEventListener("mousedown", handlClickOutside);
  }, []);

  return (
    <div className="headerWrapper" ref={dropdown}>
      <span className="openSelect" onClick={openSelect}>
        All Catrgories <i class="fa-solid fa-chevron-down"> </i>
      </span>
      {isOpenSelect === true && (
        <div className="SelectDrop">
          <div className="searchField">
            <ul className="searchResult">
              <li>Beverages</li>
              <li>Bread & Pastry</li>
              <li>Bread & Snack</li>
              <li>Breakfast & Dairy</li>
              <li>Canned Food</li>
              <li>Cold Drinks</li>
              <li>Diet Nutrition</li>
              <li>Fast Food Items</li>
              <li>Fruit & Veg</li>
              <li>More...</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SelectDrop;
