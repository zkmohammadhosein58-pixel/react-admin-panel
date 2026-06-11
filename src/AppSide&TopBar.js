import Topbar from "./components/topbar/Topbar";
import Sidebar from "./components/sidebar/Sidebar";
import { sideBarContext } from "./Contexts/SideBarContexts";
import { topBarContext } from "./Contexts/TopBarContexts";
import routes from "./routes";
import { useRoutes } from "react-router-dom";
import { useContext } from "react";
import { AppSideAndTopBarContext } from "./Contexts/AppSide&TopBarContext";

const AppSideTopBar = () => {
  const userInnerWidth = useContext(AppSideAndTopBarContext);
  let router = useRoutes(routes);
  return (
    <>
      <topBarContext.Provider value={userInnerWidth}>
        <Topbar />
      </topBarContext.Provider>
      <sideBarContext.Provider value={userInnerWidth}>
        <Sidebar />
      </sideBarContext.Provider>
      {router}
    </>
  );
};

export default AppSideTopBar;