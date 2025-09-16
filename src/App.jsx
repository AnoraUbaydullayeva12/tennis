import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { Outlet } from "react-router-dom";
import Navbar from "./components/header/Navbar";
const App = () => {
  return (
    <div>
      <Navbar/>

<div>
  <Outlet/>
</div>


      <Footer />
    </div>
  );
};

export default App;
