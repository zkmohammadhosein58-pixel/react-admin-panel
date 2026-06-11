// import React from "react";
// import "./Sidebar.css";
// import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
// import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
// import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
// import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
// import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
// import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
// import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
// import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
// import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
// import DynamicFeedOutlinedIcon from "@mui/icons-material/DynamicFeedOutlined";
// import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
// import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";
// import { NavLink } from "react-router";

// const Sidebar = () => {
//   return (
//     <aside className="main-sidebar">
//       <div className="main-sidebar-part">
//         <p className="main-sidebar-title">Dashboard</p>
//         <ul className="main-sidebar-options">
//           <NavLink
//             className={({ isActive }) => {
//               if (isActive) {
//                 return "main-sidebar-option-navlink-active";
//               } else {
//                 return "main-sidebar-option-navlink";
//               }
//             }}
//             to="/"
//           >
//             <li className="main-sidebar-option">
//               <span className="main-sidebar-option-logo">
//                 <HomeOutlinedIcon className="main-sidebar-option-home-logo" />
//               </span>
//               <span className="main-sidebar-option-text">Home</span>
//             </li>
//           </NavLink>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo">
//               <AnalyticsOutlinedIcon className="main-sidebar-option-analytics-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Analytics</span>
//           </li>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo">
//               <Inventory2OutlinedIcon className="main-sidebar-option-sales-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Sales</span>
//           </li>
//         </ul>
//       </div>
//       <div className="main-sidebar-part">
//         <p className="main-sidebar-title">Quick Menu</p>
//         <ul className="main-sidebar-options">
//           <NavLink
//             className={({ isActive }) => {
//               if (isActive) {
//                 return "main-sidebar-option-navlink-active";
//               } else {
//                 return "main-sidebar-option-navlink";
//               }
//             }}
//             to="/users"
//           >
//             <li className="main-sidebar-option">
//               <span className="main-sidebar-option-logo ">
//                 <PeopleOutlinedIcon className="main-sidebar-option-users-logo" />
//               </span>
//               <span className="main-sidebar-option-text">Users</span>
//             </li>
//           </NavLink>
//           <NavLink
//             className={({ isActive }) => {
//               if (isActive) {
//                 return "main-sidebar-option-navlink-active";
//               } else {
//                 return "main-sidebar-option-navlink";
//               }
//             }}
//             to="/newUser"
//           >
//             <li className="main-sidebar-option">
//               <span className="main-sidebar-option-logo ">
//                 <PersonAddAltOutlinedIcon className="main-sidebar-option-newuser-logo" />
//               </span>
//               <span className="main-sidebar-option-text">New user</span>
//             </li>
//           </NavLink>
//           <NavLink
//             className={({ isActive }) => {
//               if (isActive) {
//                 return "main-sidebar-option-navlink-active";
//               } else {
//                 return "main-sidebar-option-navlink";
//               }
//             }}
//             to="/products"
//           >
//             <li className="main-sidebar-option">
//               <span className="main-sidebar-option-logo ">
//                 <ShoppingBasketOutlinedIcon className="main-sidebar-option-products-logo" />
//               </span>
//               <span className="main-sidebar-option-text">Products</span>
//             </li>
//           </NavLink>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <AttachMoneyOutlinedIcon className="main-sidebar-option-transactions-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Transactions</span>
//           </li>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <AssessmentOutlinedIcon className="main-sidebar-option-trades-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Trades</span>
//           </li>
//         </ul>
//       </div>
//       <div className="main-sidebar-part">
//         <p className="main-sidebar-title">Notifications</p>
//         <ul className="main-sidebar-options">
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <EmailOutlinedIcon className="main-sidebar-option-mails-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Mails</span>
//           </li>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <DynamicFeedOutlinedIcon className="main-sidebar-option-feedbacks-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Feedbacks</span>
//           </li>
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <ForumOutlinedIcon className="main-sidebar-option-messages-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Messages</span>
//           </li>
//         </ul>
//       </div>
//       <div className="main-sidebar-part">
//         <p className="main-sidebar-title">Staff</p>
//         <ul className="main-sidebar-options">
//           <li className="main-sidebar-option">
//             <span className="main-sidebar-option-logo ">
//               <BugReportOutlinedIcon className="main-sidebar-option-reportbugs-logo" />
//             </span>
//             <span className="main-sidebar-option-text">Report Bugs</span>
//           </li>
//         </ul>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

import { useState, useContext } from "react";
import SidebarPart from "./SidebarPart";
import "./Sidebar.css";
import SidebarPartsData from "./SidebarPartsData";
import { sideBarContext } from "../../Contexts/SideBarContexts";
import { sidebarPartContext } from "../../Contexts/SideBarContexts";

const Sidebar = () => {
  const [mainSidebarPart, setMainSidebarPart] = useState(SidebarPartsData);
  const userInnerWidth = useContext(sideBarContext);
  if (userInnerWidth > 1024) {
    return (
      <aside className="main-sidebar">
        {mainSidebarPart.map((part) => {
          return (
            <sidebarPartContext.Provider value={part}>
              <SidebarPart key={part.id}></SidebarPart>
            </sidebarPartContext.Provider>
          );
        })}
      </aside>
    );
  }
};

export default Sidebar;
