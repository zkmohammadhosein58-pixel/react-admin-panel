import { useState } from "react";
import { HomeLatestTransactionsDatabase } from "../HomeDatabase";
import "./HomeLatestTransactions.css";
import HomeLatestTransaction from "./HomeLatestTransaction";

const HomeLatestTransactions = () => {
  const [homeLatestTransactionsData, setHomeLatestTransactionsData] = useState(
    HomeLatestTransactionsDatabase
  );
  return (
    <div className="home-latest-transactions">
      <h2 className="home-latest-transactions-title">Latest Transactions</h2>
      <div className="home-latest-transactions-body">
        <div className="home-latest-transactions-body-titles">
          <h2 className="home-latest-transactions-body-title">Customer</h2>
          <h2 className="home-latest-transactions-body-title">Date</h2>
          <h2 className="home-latest-transactions-body-title">Amount</h2>
          <h2 className="home-latest-transactions-body-title home-latest-transactions-body-title-status">
            Status
          </h2>
        </div>
        <div className="home-latest-transactions-items">
          {homeLatestTransactionsData.map((homeLatestTransaction) => {
            return (
              <HomeLatestTransaction
                homeLatestTransaction={homeLatestTransaction}
                key={homeLatestTransaction.id}
              ></HomeLatestTransaction>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomeLatestTransactions;
