import React, { useContext } from "react";
import "./Login.scss"
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";


const Login = () => {
  const { isShowPassWord, setIsShowPassWord } = useContext(SideBarContext);

  const Show_PassWord = isShowPassWord ? "text" : "password";

  const handPassWord = () => {
    setIsShowPassWord(!isShowPassWord);
  };
  
  return (
    <div className="Login_Container">
      <div className="Login-From">
        <div className="layOut">
          <span>Username or email * </span>
          <input type="text" placeholder="" id="login" />
          <span>Password *</span>
          <input type={Show_PassWord} placeholder="" id="login" />
          <div className="EyesPassword" onClick={handPassWord}>
            {isShowPassWord ? (
              <i class="fa-solid fa-eye"></i>
            ) : (
              <i class="fa-solid fa-eye-slash"></i>
            )}
          </div>
          <div className="checkbox-Login">
            <input type="checkbox" />
            <span>Remember me</span>
          </div>
          <button className="btnLogin"> Login </button>
          <span>Lost your password?</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
