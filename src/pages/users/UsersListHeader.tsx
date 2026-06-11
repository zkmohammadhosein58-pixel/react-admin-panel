import React from "react";
import { useState } from "react";
import { HeaderObject } from "simple-table-core";
import { USDToLocaleStringOptions } from "../../utils";
import "./UsersListHeader.css";
// import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
// import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import UserRemoveBtn from "./UserListRemoveBtn";
import UserListEditBtn from "./UserListEditBtn";

export const UsersListHeader = (isDark: boolean): HeaderObject[] => {
  const colors = isDark
    ? {
        text: "#cbd5e1",
        textSecondary: "#94a3b8",
        textTertiary: "#64748b",
        link: "#60a5fa",
        accent: "#ea580c",
        bg: "#0f172a",
        tagBg: "#1e293b",
        tagText: "#cbd5e1",
        buttonBg: "#1e293b",
        buttonText: "#cbd5e1",
        buttonHoverBg: "#334155",
      }
    : {
        text: "black",
        textSecondary: "oklch(44.6% .03 256.802)",
        textTertiary: "oklch(55.1% .027 264.364)",
        link: "oklch(64.6% .222 41.116)",
        accent: "#ea580c",
        bg: `radial-gradient(circle,rgba(0, 97, 181, 1) 0%, rgba(173, 125, 255, 1) 80%)`,
        tagBg: "rgba(255, 255, 255, 0.04)",
        tagText: "black",
        textShadow: "1px 1px 0px #000",
        buttonBg: "oklch(92.8% .006 264.531)",
        buttonText: "white",
        buttonHoverBg: "oklch(87.2% .01 258.338)",
      };

  // Custom Fit Buttons component
  const FitButtons = ({ rows, isDark}: { rows: string, isDark: boolean }) => {
    const [editUserData, setEditUserData] = useState({})
    const [deleteUserData, setDeleteUserData] = useState({})
    function userEditBtnHandler() {
      setEditUserData(rows.row);
    }
    function userDeleteBtnHandler() {
      setDeleteUserData(rows.row)

    }
    const fitColors = isDark
      ? {
          selected: "oklch(62.7% .194 149.214)", // green-600
          unselected: "oklch(52.7% .154 150.069)", // green-700
        }
      : {
          selected: "oklch(87.1% .15 154.449)", // green-300
          unselected: "oklch(92.5% .084 155.995)", // green-200
        };

    const noColors = isDark
      ? {
          selected: "oklch(64.6% .222 41.116)", // orange-600
          unselected: "oklch(55.3% .195 38.402)", // orange-700
        }
      : {
          selected: "oklch(83.7% .128 66.29)", // orange-300
          unselected: "oklch(90.1% .076 70.697)", // orange-200
        };

    return (
      <div
        className="user-list-header-action"
        style={{ display: "flex", alignItems: "center" }}
      >
        {/* <button
          className="button user-list-header-action-edit-btn"
          onClick={() => {userEditBtnHandler()}}
          style={{
            color: colors.buttonText,
          }}
        >
          <span className="user-list-header-action-edit-btn-text">EDIT</span>
          <EditOutlinedIcon style={{ fontSize: "medium" }}></EditOutlinedIcon>
        </button> */}
        <UserListEditBtn rows={rows}></UserListEditBtn>
        {/* <button
          className="button user-list-header-action-remove-btn"
          onClick={() => {userDeleteBtnHandler()}}
          style={{
            color: colors.buttonText,
          }}
        >
          <DeleteOutlinedIcon
            style={{ fontSize: "medium" }}
          ></DeleteOutlinedIcon>
          <span className="user-list-header-action-remove-btn-text">
            REMOVE
          </span>
        </button> */}
        <UserRemoveBtn rows={rows}></UserRemoveBtn>
      </div>
    );
  };

  return [
    {
      accessor: "id",
      label: "ID",
      width: "1.5fr",
      align: "center",
      isSortable: true,
      type: "string",
      cellRenderer: ({ row }) => {
        const initials = row.id as string;
        return (
          <div
            className="user-list-header-action-id-text"
            style={{
              color: colors.tagText,
            }}
          >
            {row.id as string}
          </div>
        );
      },
    },
    {
      accessor: "user",
      label: "USER",
      width: "2.9fr",
      align: "center",
      isSortable: true,
      type: "string",
      cellRenderer: ({ row }) => {
        return (
          <div
            className="user-list-header-user"
            style={{
              color: colors.tagText,
            }}
          >
            {row.user as string}
          </div>
        );
      },
    },
    {
      accessor: "email",
      label: "EMAIL",
      width: "3.3fr",
      isSortable: true,
      align: "center",
      type: "string",
      cellRenderer: ({ row }) => {
        return (
          <div
            className="user-list-header-email"
            style={{
              color: colors.tagText,
            }}
          >
            {row.email as string}
          </div>
        );
      },
    },
    {
      accessor: "status",
      label: "STATUS",
      width: "1.5fr",
      isSortable: true,
      align: "center",
      type: "string",
      cellRenderer: ({ row }) => {
        return (
          <>
            {(row.status as string) === "ACTIVE" ? (
              <div className="user-list-header-status user-list-header-status-active">
                {row.status as string}
              </div>
            ) : (
              <div className="user-list-header-status user-list-header-status-inactive">
                {row.status as string}
              </div>
            )}
          </>
        );
      },
    },
    {
      accessor: "transaction",
      label: "TRANSACTION",
      width: "2fr",
      isSortable: true,
      align: "center",
      type: "number",
      cellRenderer: ({ row }) => {
        const listName = row.transaction as number;
        return (
          <div className="user-list-header-transaction">
            {
              listName.toLocaleString(
                "en-US",
                USDToLocaleStringOptions
              ) as string
            }
          </div>
        );
      },
    },
    {
      accessor: "_fit",
      label: "ACTION",
      width: "2.7fr",
      align: "center",
      cellRenderer: (rows) => {
        return <FitButtons rows={rows} isDark={isDark} />;
      },
    },
  ];
};
