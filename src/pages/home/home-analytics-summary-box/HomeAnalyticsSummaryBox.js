import "./HomeAnalyticsSummaryBox.css";

import ArrowUpwardOutlinedIcon from "@mui/icons-material/ArrowUpwardOutlined";
import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";

import { USDToLocaleStringOptions } from "../../../utils";

const HomeAnalyticsSummaryBox = (props) => {
  let {
    homeAnalyticsSummaryBoxTitle: BoxTitle,
    homeAnalyticsSummaryBoxNumber: BoxNumber,
    homeAnalyticsSummaryBoxPercantage: BoxPercantage,
  } = props.summaryBox;
  return (
    <div className="home-analytics-summary-box">
      <h2 className="home-analytics-summary-box-title">{BoxTitle}</h2>
      <div className="home-analytics-summary-box-numbers">
        <span className="home-analytics-summary-box-number">
          {BoxNumber.toLocaleString("en-US", USDToLocaleStringOptions)}
        </span>
        {BoxPercantage > 0 ? (
          <span className="home-analytics-summary-box-ascend-percantage">
            {BoxPercantage}%
          </span>
        ) : (
          <span className="home-analytics-summary-box-descend-percantage">
            {BoxPercantage}%
          </span>
        )}
        <span className="home-analytics-summary-box-percantage-descend-icon">
          {BoxPercantage > 0 ? (
            <ArrowUpwardOutlinedIcon className="home-analytics-summary-box-percantage-ascend-icon" />
          ) : (
            <ArrowDownwardOutlinedIcon className="home-analytics-summary-box-percantage-descend-icon" />
          )}
        </span>
      </div>
      <h3 className="home-analytics-summary-box-description">
        Compared to last month
      </h3>
    </div>
  );
};

export default HomeAnalyticsSummaryBox;
