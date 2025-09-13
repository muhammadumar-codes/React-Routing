import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";

import "./RootLayout.css";

function RootLayout() {
  return (
    <>
      <Header />

      <div className="root-layout-container">
        <Outlet />
      </div>
    </>
  );
}

export default RootLayout;
