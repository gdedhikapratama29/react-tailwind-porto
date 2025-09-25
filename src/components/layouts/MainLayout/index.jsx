import React from "react";
import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import Navbar from "../../commons/molecules/Navbar";

const MainLayout = () => {
  return (
    <main className="relative mx-auto box-border flex min-h-screen w-full max-w-[1444px] flex-col gap-4 overflow-x-hidden p-4">
      <Navbar />
      <Outlet />
    </main>
  );
};

export default MainLayout;
