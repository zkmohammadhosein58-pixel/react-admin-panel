import React from "react";
import "./HomeNewJoinMembers.css";
import { useState } from "react";
import { HomeNewJoinMembersDatabse } from "../HomeDatabase";
import HomeNewJoinMembersItem from "./HomeNewJoinMembersItem";

const HomeNewJoinMembers = () => {
  const [HomeNewJoinMembersDatas, setHomeNewJoinMembersDatas] = useState(
    HomeNewJoinMembersDatabse
  );

  return (
    <>
      <div className="home-new-join-members">
        <h2 className="home-new-join-members-title">New Join Members</h2>
        <div className="home-new-join-members-items">
          {HomeNewJoinMembersDatas.map((data) => {
            return <HomeNewJoinMembersItem data={data} />;
          })}
        </div>
      </div>
    </>
  );
};

export default HomeNewJoinMembers;
