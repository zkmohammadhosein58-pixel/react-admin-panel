import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import DynamicFeedOutlinedIcon from "@mui/icons-material/DynamicFeedOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";

let sidebarPartsData = [
    {
      id: 1,
      sidebarPartName: "Dashboard",
      sidebarPartOptions: [
        {
          id: 11,
          optionName: "Home",
          optionIcon: (
            <HomeOutlinedIcon className="main-sidebar-option-home-logo" />
          ),
          optionRoute: "/",
        },
        {
          id: 12,
          optionName: "Analytics",
          optionIcon: (
            <AnalyticsOutlinedIcon className="main-sidebar-option-analytics-logo" />
          ),
          optionRoute: "/analytics",
        },
        {
          id: 13,
          optionName: "Sales",
          optionIcon: (
            <Inventory2OutlinedIcon className="main-sidebar-option-sales-logo" />
          ),
          optionRoute: "/sales",
        },
      ],
    },

    {
      id: 2,
      sidebarPartName: "Quick Menu",
      sidebarPartOptions: [
        {
          id: 21,
          optionName: "Users",
          optionIcon: (
            <PeopleOutlinedIcon className="main-sidebar-option-users-logo" />
          ),
          optionRoute: "/users",
        },
        {
          id: 22,
          optionName: "Add User",
          optionIcon: (
            <PersonAddAltOutlinedIcon className="main-sidebar-option-newuser-logo" />
          ),
          optionRoute: "/newUser",
        },
        {
          id: 23,
          optionName: "Products",
          optionIcon: (
            <ShoppingBasketOutlinedIcon className="main-sidebar-option-products-logo" />
          ),
          optionRoute: "/products",
        },
        {
          id: 24,
          optionName: "Transactions",
          optionIcon: (
            <AttachMoneyOutlinedIcon className="main-sidebar-option-transactions-logo" />
          ),
          optionRoute: "/transactions",
        },
        {
          id: 25,
          optionName: "Trades",
          optionIcon: (
            <AssessmentOutlinedIcon className="main-sidebar-option-trades-logo" />
          ),
          optionRoute: "/trades",
        },
      ],
    },

    {
      id: 3,
      sidebarPartName: "Notifications",
      sidebarPartOptions: [
        {
          id: 31,
          optionName: "Mails",
          optionIcon: (
            <EmailOutlinedIcon className="main-sidebar-option-mails-logo" />
          ),
          optionRoute: "/mails",
        },
        {
          id: 32,
          optionName: "Feedbacks",
          optionIcon: (
            <DynamicFeedOutlinedIcon className="main-sidebar-option-feedbacks-logo" />
          ),
          optionRoute: "/feedbacks",
        },
        {
          id: 33,
          optionName: "Messages",
          optionIcon: (
            <ForumOutlinedIcon className="main-sidebar-option-messages-logo" />
          ),
          optionRoute: "/messages",
        },
      ],
    },

    {
      id: 4,
      sidebarPartName: "Staff",
      sidebarPartOptions: [
        {
          id: 41,
          optionName: "Report Bugs",
          optionIcon: (
            <BugReportOutlinedIcon className="main-sidebar-option-reportbugs-logo" />
          ),
          optionRoute: "/reportBugs",
        },
      ],
    },
  ]

export default sidebarPartsData