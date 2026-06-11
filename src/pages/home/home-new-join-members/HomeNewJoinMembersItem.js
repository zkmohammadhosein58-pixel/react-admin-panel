import React from "react";
import "./HomeNewJoinMembersItem.css";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";

const HomeNewJoinMembersItem = (props) => {
  let {
    HomeNewJoinMemberFullName: Fullname,
    HomeNewJoinMemberJob: Job,
    HomeNewJoinMemberPicture: pic,
  } = props.data;

  return (
    <div className="home-new-join-members-item">
      <div className="home-new-join-members-item-all-info">
      <img
        className="home-new-join-members-item-pic"
        src={pic}
        alt={Fullname}
      />
      <div className="home-new-join-members-item-info">
        <h3 className="home-new-join-members-item-name">{Fullname}</h3>
        <h3 className="home-new-join-members-item-job">{Job}</h3>
      </div>        
      </div>

      <div className="home-new-join-members-item-display-btn">
        <span className="home-new-join-members-display-btn-icon">
          <RemoveRedEyeOutlinedIcon
            sx={{ fontSize: 20 }}
          ></RemoveRedEyeOutlinedIcon>
        </span>
        <span className="home-new-join-members-display-btn-text">Display</span>
      </div>
    </div>
  );
};

export default HomeNewJoinMembersItem;
