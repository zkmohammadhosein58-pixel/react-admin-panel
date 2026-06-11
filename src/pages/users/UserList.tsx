import { UsersListHeader } from "./UsersListHeader.tsx";
import { useState, useEffect } from "react";
import {
  SimpleTable,
  CellChangeProps,
} from "simple-table-core";

import "simple-table-core/styles.css";
import "./UsersCustomTheme.css";
import UsersListFooter from "./UsersListFooter.tsx";
import { UseUsersListData } from "./UseUsersListData.tsx";

const UserList = ({
  expandIcon,
  filterIcon,
  headerCollapseIcon,
  headerExpandIcon,
  nextIcon,
  onGridReady,
  prevIcon,
  sortDownIcon,
  sortUpIcon,
  theme = "custom-light",
}: {
  expandIcon?: React.ReactNode;
  filterIcon?: React.ReactNode;
  headerCollapseIcon?: React.ReactNode;
  headerExpandIcon?: React.ReactNode;
  height?: number | null;
  nextIcon?: React.ReactNode;
  onGridReady?: () => void;
  prevIcon?: React.ReactNode;
  sortDownIcon?: React.ReactNode;
  sortUpIcon?: React.ReactNode;
  theme?: "custom-light" | "custom-dark";
}) => {
  const { data: fetchedData, isLoading } = UseUsersListData();
  const [data, setData] = useState(fetchedData);
  const [rowsPerPage, setRowsPerPage] = useState(100);

  const isDark = theme === "custom-dark";

  // Update local data when fetched data changes
  useEffect(() => {
    setData(fetchedData);
  }, [fetchedData]);

  const handleCellEdit = ({ accessor, newValue, row }: CellChangeProps) => {
    setData((prevData) =>
      prevData.map((item) => {
        if (item.id === row.id) {
          return {
            ...item,
            [accessor]: newValue,
          };
        }
        return item;
      })
    );
  };

  if (isLoading) return <></>;

  return (
    <div className={`custom-theme-container theme-${theme}`}>
      <SimpleTable
        columnReordering
        columnResizing
        defaultHeaders={UsersListHeader(isDark)}
        enableRowSelection={false}
        expandIcon={expandIcon}
        filterIcon={filterIcon}
        footerRenderer={(props) => (
          <UsersListFooter
            {...props}
            isDark={isDark}
            setRowsPerPage={setRowsPerPage}
          />
        )}
        headerCollapseIcon={headerCollapseIcon}
        headerExpandIcon={headerExpandIcon}
        headerHeight={48}
        height={"82vh"}
        nextIcon={nextIcon}
        onCellEdit={handleCellEdit}
        onGridReady={onGridReady}
        prevIcon={prevIcon}
        rowHeight={92}
        rowIdAccessor="id"
        rows={data}
        rowsPerPage={rowsPerPage}
        shouldPaginate
        sortDownIcon={sortDownIcon}
        sortUpIcon={sortUpIcon}
        theme="custom"
      />
    </div>
  );
};

export default UserList;
