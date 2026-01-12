import React, { useContext } from "react";
import Login from "../../Signin/Login/Login";
import Registers from "../../Signin/Registers/Registers";
import { SideBarContext } from "../../../Assets/Contexts/AuthContexts";
import "./SignIn.scss";

const SignIn = () => {
  const { isLogin, setIsLogin, setIsRegister } = useContext(SideBarContext);

  const hand_Login = () => {
    console.log("Login Click");
    setIsLogin(true);
    setIsRegister(false);
  };

  const hand_Register = () => {
    console.log("Register Click");
    setIsLogin(false);
    setIsRegister(true);
  };

  return (
    <div className="SignIn_Container">
      <div className="SignIn_From">
        <div className="Layout">
          <div className="head">
            <span>
              <i class="fa-solid fa-user-group"></i>
            </span>

            <h2>sign in</h2>
          </div>

          <div className="content">
            <div className="LoginFrom" onClick={hand_Login}>
              LOGIN
            </div>
            <div className="RegisterFrom" onClick={hand_Register}>
              REGISTER
            </div>
          </div>

          {isLogin ? <Login /> : <Registers />}
        </div>
      </div>
    </div>
  );
};

export default SignIn;
