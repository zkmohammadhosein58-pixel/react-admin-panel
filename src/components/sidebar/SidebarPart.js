import "./SidebarPart.css";
import SidebarOption from "./SidebarOption";
import { useContext } from "react";
import {
  sidebarOptionContext,
  sidebarPartContext,
} from "../../Contexts/SideBarContexts";

const SidebarPart = () => {
  const part = useContext(sidebarPartContext);
  let { sidebarPartName: Name, sidebarPartOptions: Options } = part;
  return (
    <div className="main-sidebar-part">
      <p className="main-sidebar-title">{Name}</p>
      <ul className="main-sidebar-options">
        {Options.map((option) => {
          return (
            <sidebarOptionContext.Provider value={option}>
              <SidebarOption key={option.id}></SidebarOption>
            </sidebarOptionContext.Provider>
          );
        })}
      </ul>
    </div>
  );
};

export default SidebarPart;
