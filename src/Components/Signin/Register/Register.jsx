import React, { useContext, useEffect, useState } from "react";
import "./Register.scss";
import { SideBarContext } from "../../Assets/Contexts/AuthContexts";

const Register = () => {
  const { isShowPassWord, setIsShowPassWord } = useContext(SideBarContext);

  const Show_PassWord = isShowPassWord ? "text" : "password";

  const handPassWord = () => {
    setIsShowPassWord(!isShowPassWord);
  };

  const handle_input = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    console.log(event.target.name);
    console.log(event.target.value);
  };

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    localStorage.setItem("Name:", JSON.stringify(name));
  }, [name]);

  return (
    <div className="Register-Container">
      <div className="Register-From">
        <span>Email address:</span>
        <input
          type="text"
          placeholder=""
          value={name}
          id="register"
          onChange={(e) => setName(e.target.value)}
        />
        <span>Password*</span>
        <input
          type={Show_PassWord}
          placeholder=""
          id="register"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="EyesPassword" onClick={handPassWord}>
          {isShowPassWord ? (
            <i class="fa-solid fa-eye"></i>
          ) : (
            <i class="fa-solid fa-eye-slash"></i>
          )}
          '
        </div>

        <button className="btnRegister"> Register </button>
        <div className="lable-register">
          <span>Sign up today and you will be able to:</span>
          <ul>
            <li>
              <i class="fa-solid fa-check"></i>
              <a href="">Quick checkout for a seamless shopping experience</a>
            </li>
            <li>
              <i class="fa-solid fa-check"></i>
              <a href="">Stay up-to-date with order tracking</a>
            </li>
            <li>
              <i class="fa-solid fa-check"></i>
              <a href="">Simplify record keeping with purchase history</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Register;
