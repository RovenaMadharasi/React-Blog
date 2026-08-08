import { Outlet } from "react-router-dom";

import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Template() {
  return (
    <>
      <TopBar />
      <Navbar />

      <Outlet />

      <Footer />
    </>
  );
}

export default Template;