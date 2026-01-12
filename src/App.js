import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./Components/Header/Header";
import { Routes, Route } from "react-router-dom";
import Home from "./Page/Home/Home";
import LeftBar from "./Components/LeftBar/LeftBar";
import CartDetail from "./Components/SideBar/CartDetail/CartDetail";
import About from "./Components/Product_desc/About/About";
import Shop from "./Components/Product_desc/Shop/Shop";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/CartDetail" element={<CartDetail />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
