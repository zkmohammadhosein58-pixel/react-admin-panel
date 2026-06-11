import { useContext } from "react";
import { sidebarOptionContext } from "../../Contexts/SideBarContexts";
import "./SidebarOption.css";
import { NavLink } from "react-router";

const SidebarOption = () => {
  const option = useContext(sidebarOptionContext);
  let { optionRoute: Route, optionIcon: Icon, optionName: Name } = option;
  return (
    <NavLink
      className={({ isActive }) => {
        if (isActive) {
          return "main-sidebar-option-navlink-active";
        } else {
          return "main-sidebar-option-navlink";
        }
      }}
      to={Route}
    >
      <li className="main-sidebar-option">
        <span className="main-sidebar-option-logo">{Icon}</span>
        <span className="main-sidebar-option-text">{Name}</span>
      </li>
    </NavLink>
  );
};

export default SidebarOption;
