import React from "react";
import "./Topbar.css";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LanguageIcon from "@mui/icons-material/Language";
import SettingsIcon from "@mui/icons-material/Settings";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";

export default function Topbar(props) {
  if (props.userInnerWidth > 1024) {
    return (
      <div className="topbar">
        <div className="topbarWrapper">
          <div className="topLeft">
            <span className="logo">MHZ CMS</span>
          </div>
          <div className="topCenter"></div>
          <div className="topRight">
            <div className="topbarIconContainer">
              <NotificationsIcon className="topbarIcon topbarNotificationsIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <LanguageIcon className="topbarIcon topbarLanguageIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <SettingsIcon className="topbarIcon topbarSettingsIcon" />
            </div>
            <img src="images/npm.png" className="topAvatar" />
          </div>
        </div>
      </div>
    );
  } else if (props.userInnerWidth < 480) {
    return (
      <div className="topbar">
        <div className="topbarWrapper">
          <div className="topLeft">
            <span className="logo"><MenuOutlinedIcon style={{fontSize: '2rem'}}></MenuOutlinedIcon></span>
          </div>
          <div className="topCenter"></div>
          <div className="topRight">
            <div className="topbarIconContainer">
              <NotificationsIcon style={{fontSize: '1.2rem'}} className="topbarIcon topbarNotificationsIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <LanguageIcon style={{fontSize: '1.2rem'}} className="topbarIcon topbarLanguageIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <SettingsIcon style={{fontSize: '1.2rem'}} className="topbarIcon topbarSettingsIcon" />
            </div>
            <img src="images/npm.png" className="topAvatar" />
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="topbar">
        <div className="topbarWrapper">
          <div className="topLeft">
            <span className="logo"><MenuOutlinedIcon style={{fontSize: '2.5rem'}}></MenuOutlinedIcon></span>
          </div>
          <div className="topCenter"></div>
          <div className="topRight">
            <div className="topbarIconContainer">
              <NotificationsIcon className="topbarIcon topbarNotificationsIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <LanguageIcon className="topbarIcon topbarLanguageIcon" />
              <span className="topIconBadge">2</span>
            </div>
            <div className="topbarIconContainer">
              <SettingsIcon className="topbarIcon topbarSettingsIcon" />
            </div>
            <img src="images/npm.png" className="topAvatar" />
          </div>
        </div>
      </div>
    );
  }
}
