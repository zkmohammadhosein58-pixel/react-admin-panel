import "./Home.css";
import { useState } from "react";
import { HomeAnalyticsSummaryBoxDatabase } from "./HomeDatabase";
import HomeAnalyticsSummaryBox from "./home-analytics-summary-box/HomeAnalyticsSummaryBox";
import HomeNewJoinMembers from "./home-new-join-members/HomeNewJoinMembers";
import HomeLatestTransactions from "./home-latest-transactions/HomeLatestTransactions";

export default function Home() {
  const [homeAnalyticsSummaryBoxDatabase, setHomeAnalyticsSummaryBoxDatabase] =
    useState(HomeAnalyticsSummaryBoxDatabase);
  return (
    <section className="home-analytics-summaries">
      {homeAnalyticsSummaryBoxDatabase.map((summaryBox) => {
        return (
          <HomeAnalyticsSummaryBox
            key={summaryBox.id}
            summaryBox={summaryBox}
          ></HomeAnalyticsSummaryBox>
        );
      })}
      <HomeNewJoinMembers></HomeNewJoinMembers>
      <HomeLatestTransactions></HomeLatestTransactions>
    </section>
  );
}
