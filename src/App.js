import { useState, useEffect } from "react";
import "./App.css";
import AppSideTopBar from "./AppSide&TopBar";
import { AppSideAndTopBarContext } from "./Contexts/AppSide&TopBarContext";
import { keyframes } from "styled-components";

export default function App() {
  const [userInnerWidth, setUserInnerWidth] = useState(window.innerWidth);
  useEffect(() => {
    function handleResize() {
      setUserInnerWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
  });

  if (userInnerWidth > 1024) {
    return (
      <div className="page">
        <AppSideAndTopBarContext.Provider value={userInnerWidth}>
          <AppSideTopBar />
        </AppSideAndTopBarContext.Provider>
      </div>
    );
  } else {
    return (
      <div>
        <AppSideAndTopBarContext.Provider value={userInnerWidth}>
          <AppSideTopBar />
        </AppSideAndTopBarContext.Provider>
      </div>
    );
  }
}