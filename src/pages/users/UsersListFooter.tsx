import React from "react";
import { FooterRendererProps } from "simple-table-core";
import "./UsersListFooter.css";
import KeyboardArrowLeftOutlinedIcon from "@mui/icons-material/KeyboardArrowLeftOutlined";
import KeyboardArrowRightOutlinedIcon from "@mui/icons-material/KeyboardArrowRightOutlined";

const UsersListFooter = ({
  currentPage,
  totalPages,
  rowsPerPage,
  totalRows,
  startRow,
  endRow,
  onPageChange,
  onNextPage,
  onPrevPage,
  hasNextPage,
  hasPrevPage,
  isDark,
  setRowsPerPage,
}: FooterRendererProps & {
  isDark?: boolean;
  setRowsPerPage: (rowsPerPage: number) => void;
}) => {
  // Generate visible page numbers with current page centered
  const generateVisiblePages = (
    currentPage: number,
    totalPages: number
  ): number[] => {
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      // Show all pages if we have fewer than maxVisible
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Calculate start and end to center current page
    let start = currentPage - 2;
    let end = currentPage + 2;

    // Adjust if we're near the beginning
    if (start < 1) {
      start = 1;
      end = Math.min(maxVisible, totalPages);
    }

    // Adjust if we're near the end
    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, totalPages - maxVisible + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = generateVisiblePages(currentPage, totalPages);

  const colors = isDark
    ? {
        bg: "#0f172a",
        border: "#334155",
        text: "#cbd5e1",
        textBold: "#e2e8f0",
        inputBg: "#1e293b",
        inputBorder: "#475569",
        buttonBg: "#1e293b",
        buttonBorder: "#475569",
        buttonText: "#cbd5e1",
        activeBg: "#334155",
        activeText: "#ea580c",
      }
    : {
        bg: `radial-gradient(circle,rgba(0, 97, 181, 1) 0%, rgba(173, 125, 255, 1) 80%)`,
        border: "#e5e7eb",
        text: "#ffffffff",
        inputText: "black",
        textBold: "#374151",
        inputBg: "#c5c5ffff",
        inputBorder: "#d1d5db",
        buttonBg: "white",
        buttonBorder: "#d1d5db",
        buttonText: "#6b7280",
        activeBg: "#c5c5ffff",
        activeText: "#0061B5FF",
      };

  return (
    <footer
      className="user-list-footer"
      style={{
        borderTop: `1px solid ${colors.border}`,
        background: colors.bg,
      }}
    >
      {/* Results text */}
      <p
        className="user-list-footer-results-text"
        style={{
          color: colors.text,
        }}
      >
        Showing{" "}
        <span className="user-list-footer-results-text-start-row">
          {startRow}
        </span>{" "}
        to{" "}
        <span className="user-list-footer-results-text-end-row">{endRow}</span>{" "}
        of{" "}
        <span className="user-list-footer-results-text-totall-rows">
          {totalRows}
        </span>{" "}
        results
      </p>

      {/* Controls */}
      <div className="user-list-footer-controls">
        {/* Page size selector */}
        <div className="user-list-footer-page-size">
          <label
            className="user-list-footer-page-size-label"
            htmlFor="itemsPerPage"
            style={{ color: colors.text }}
          >
            Show
          </label>
          <select
            className="user-list-footer-page-size-selector"
            id="itemsPerPage"
            value={rowsPerPage}
            onChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              onPageChange(1);
            }}
            style={{
              border: `1px solid ${colors.inputBorder}`,
              backgroundColor: colors.inputBg,
              color: colors.inputText,
            }}
          >
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="200">200</option>
            <option value="10000">all</option>
          </select>
          <span
            className="user-list-footer-page-size-selector-text"
            style={{
              color: colors.text,
            }}
          >
            per page
          </span>
        </div>

        {/* Pagination */}
        <nav className="user-list-footer-pagination">
          {/* Previous button */}
          <button
            className="user-list-footer-pagination-previous-button"
            onClick={onPrevPage}
            disabled={!hasPrevPage}
            style={{
              border: `1px solid ${colors.buttonBorder}`,
              backgroundColor: colors.buttonBg,
              color: colors.buttonText,
              cursor: hasPrevPage ? "pointer" : "not-allowed",
              opacity: hasPrevPage ? 1 : 0.5,
            }}
          >
            <KeyboardArrowLeftOutlinedIcon style={{fontSize:'1.2rem'}}>
            </KeyboardArrowLeftOutlinedIcon>
          </button>

          {/* Page buttons */}
          {visiblePages.map((page) => (
            <button
              className="user-list-footer-pagination-page-buttons"
              key={page}
              onClick={() => onPageChange(page)}
              style={{
                border: `1px solid ${colors.buttonBorder}`,
                backgroundColor:
                  currentPage === page ? colors.activeBg : colors.buttonBg,
                color: currentPage === page ? colors.activeText : colors.text,
              }}
            >
              {page}
            </button>
          ))}

          {/* Next button */}
          <button
            className="user-list-footer-pagination-next-button"
            onClick={onNextPage}
            disabled={!hasNextPage}
            style={{
              border: `1px solid ${colors.buttonBorder}`,
              backgroundColor: colors.buttonBg,
              color: colors.buttonText,
              cursor: hasNextPage ? "pointer" : "not-allowed",
              opacity: hasNextPage ? 1 : 0.5,
            }}
          >
            <KeyboardArrowRightOutlinedIcon style={{fontSize:'1.2rem'}}>
            </KeyboardArrowRightOutlinedIcon>
          </button>
        </nav>
      </div>
    </footer>
  );
};

export default UsersListFooter;