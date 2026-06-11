import React from "react";
import "./HomeLatestTransaction.css";

import {USDToLocaleStringOptions} from '../../../utils'

const HomeLatestTransaction = (props) => {
  let {
    HomeLatestTransactionerFullName: FullName,
    HomeLatestTransactionDate: Date,
    HomeLatestTransactionAmount: Amount,
    HomeLatestTransactionerPicture: Picture,
    HomeLatestTransactionerStatus: Status,
  } = props.homeLatestTransaction;
  return (
    <div className="home-latest-transactions-item">
      <div className="home-latest-transactions-item-customer">
        <img
          src={Picture}
          alt={FullName}
          className="home-latest-transactions-item-picture"
        />
        <h3 className="home-latest-transactions-item-title">{FullName}</h3>
      </div>
      <h3 className="home-latest-transactions-item-date">{Date}</h3>
      <h3 className="home-latest-transactions-item-amount">
        {Amount.toLocaleString("en-US", USDToLocaleStringOptions)}
      </h3>
      {Status === "Approved" ? (
        <h3 className="home-latest-transactions-item-status-approved">
          {Status}
        </h3>
      ) : (
        <h3 className="home-latest-transactions-item-status-rejected">
          {Status}
        </h3>
      )}
    </div>
  );
};

export default HomeLatestTransaction;
