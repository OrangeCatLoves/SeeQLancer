import theme from "@/theme";
import { BugType, ORDER } from "@/types";
import {
  TableRow,
  TableCell,
  Checkbox,
  Box,
  Button,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableContainer,
  TablePagination,
  Typography,
} from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import BugLabel from "../../common/BugLabel/BugLabel";
import {
  capitaliseFirstLetter,
  convertSeverityToInt,
  getSeverityColor,
} from "@/utilities/utilities";
import BugMenu from "./popovers/BugMenu/BugMenu";
import BugTableHeader from "./BugTableHeader";
import { useRouter } from "next/navigation";

function descendingComparator<T extends BugType>(a: T, b: T, orderBy: keyof T) {
  if (orderBy === "label") {
    // if orderBy is "label", compare the nested string value
    const a_label = a.label?.value.toLowerCase() ?? "";
    const b_label = b.label?.value.toLowerCase() ?? "";
    if (b_label < a_label) return -1;
    if (b_label > a_label) return 1;
    return 0;
  }
  if (orderBy === "severity") {
    const a_severity = convertSeverityToInt(a.severity?.toLowerCase());
    const b_severity = convertSeverityToInt(b.severity?.toLowerCase());
    if (b_severity < a_severity) return -1;
    if (b_severity > a_severity) return 1;
    return 0;
  }
  const aVal = a[orderBy] as string | number;
  const bVal = b[orderBy] as string | number;

  // If sorting by testId, apply secondary sort by bugId (if testId is the same)
  if (orderBy === "testId") {
    if (bVal < aVal) return -1;
    if (bVal > aVal) return 1;
    const aBugId = a.bugId as number;
    const bBugId = b.bugId as number;
    if (bBugId < aBugId) return -1;
    if (bBugId > aBugId) return 1;
    return 0;
  }

  if (bVal < aVal) return -1;
  if (bVal > aVal) return 1;
  return 0;
}

function getComparator<Key extends keyof BugType>(
  order: ORDER,
  orderBy: Key
): (a: BugType, b: BugType) => number {
  return order === ORDER.DESCENDING
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

interface BugTableProps {
  data: BugType[];
  selectedRows: readonly number[];
  setSelectedRows: Dispatch<SetStateAction<readonly number[]>>;
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  selectedBug: BugType | null;
  setSelectedBug: Dispatch<SetStateAction<BugType | null>>;
  setIsEditBugModalOpen: Dispatch<SetStateAction<boolean>>;
  handleDeleteBug: () => void;
  handleMarkResolved: () => void;
}

const BugTable: React.FC<BugTableProps> = ({
  data,
  selectedBug,
  selectedRows,
  setSelectedRows,
  currentPage,
  setCurrentPage,
  setSelectedBug,
  setIsEditBugModalOpen,
  handleDeleteBug,
  handleMarkResolved,
}) => {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null); // Bug menu anchor

  const [order, setOrder] = useState<ORDER>(ORDER.ASCENDING); // Table sort order
  const [orderBy, setOrderBy] = useState<keyof BugType>("testId"); // Order property
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // -- Table handlers --
  const handleRequestSort = (
    _: React.MouseEvent<unknown>,
    property: keyof BugType
  ) => {
    const isAsc = orderBy === property && order === ORDER.ASCENDING;
    setOrder(isAsc ? ORDER.DESCENDING : ORDER.ASCENDING);
    setOrderBy(property);
  };

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = data.map((bug) => bug.bugId);
      setSelectedRows(newSelected);
      return;
    }
    setSelectedRows([]);
  };

  const handleRowClick = (_: React.MouseEvent<unknown>, id: number) => {
    const selectedIndex = selectedRows.indexOf(id);
    let newSelected: readonly number[] = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1)
      );
    }
    setSelectedRows(newSelected);
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value));
    setCurrentPage(0);
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    currentPage > 0
      ? Math.max(0, (1 + currentPage) * rowsPerPage - data.length)
      : 0;

  const visibleRows = React.useMemo(
    () =>
      [...data]
        .sort(getComparator(order, orderBy))
        .slice(
          currentPage * rowsPerPage,
          currentPage * rowsPerPage + rowsPerPage
        ),
    [order, orderBy, currentPage, rowsPerPage, data]
  );

  // -- Modal handlers --
  const isBugMenuOpen = Boolean(anchorEl);

  const handleBugMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleBugMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEditBugModalOpen = () => {
    setIsEditBugModalOpen(true);
    setAnchorEl(null);
  };

  return (
    <>
      {selectedBug && (
        <BugMenu
          selectedBug={selectedBug}
          anchorEl={anchorEl}
          isOpen={isBugMenuOpen}
          handleClose={handleBugMenuClose}
          handleEditBugModalOpen={handleEditBugModalOpen}
          handleDeleteBug={handleDeleteBug}
          handleMarkResolved={handleMarkResolved}
        />
      )}
      <TableContainer>
        <Table size="small" aria-labelledby="tableTitle">
          <BugTableHeader
            numSelected={selectedRows.length}
            order={order}
            orderBy={orderBy}
            onSelectAllClick={handleSelectAllClick}
            onRequestSort={handleRequestSort}
            rowCount={data.length}
          />
          <TableBody>
            {visibleRows.map((bug) => {
              const isItemSelected = selectedRows.includes(bug.bugId);
              return (
                <TableRow
                  hover
                  onClick={(event) => handleRowClick(event, bug.bugId)}
                  role="checkbox"
                  aria-checked={isItemSelected}
                  tabIndex={-1}
                  key={bug.bugId}
                  selected={isItemSelected}
                  sx={{ cursor: "pointer" }}
                >
                  <TableCell padding="checkbox">
                    <Checkbox color="primary" checked={isItemSelected} />
                  </TableCell>
                  <TableCell component="th" scope="row" padding="none">
                    <Typography variant="subtitle2">#{bug.bugId}</Typography>
                    {bug.bugTitle && (
                      <Typography
                        variant="body2"
                        color={theme.palette.text.secondary}
                      >
                        {bug.bugTitle}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell component="th" scope="row" padding="none">
                    <Typography variant="subtitle2">#{bug.testId}</Typography>
                    {bug.testTitle && (
                      <Typography
                        variant="body2"
                        color={theme.palette.text.secondary}
                      >
                        {capitaliseFirstLetter(bug.testTitle)}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {bug.isActive ? "Active" : "Resolved"}
                  </TableCell>
                  <TableCell align="left">
                    {bug.label ? (
                      <BugLabel label={bug.label} />
                    ) : (
                      <Typography>-</Typography>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    <Stack direction="row" alignItems="center" gap={1}>
                      {bug.severity ? (
                        <>
                          <Box
                            sx={{
                              width: 10,
                              height: 10,
                              borderRadius: "50%",
                              bgcolor: getSeverityColor(bug.severity),
                            }}
                          />
                          <Typography variant="body2">
                            {capitaliseFirstLetter(bug.severity.toLowerCase())}
                          </Typography>
                        </>
                      ) : (
                        "-"
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell align="left">
                    <Stack direction="row" alignItems="center" gap={1}>
                      {bug.stackTrace ? (
                        <Typography
                          variant="body2"
                          sx={{
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            maxWidth: 210,
                            fontStyle: "italic",
                          }}
                        >
                          {bug.stackTrace
                            .replace(/^--java\.lang\.AssertionError:\s*/, "")
                            .trim()}
                        </Typography>
                      ) : (
                        "-"
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell align="left">
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Button
                        size="small"
                        onClick={(event) => {
                          event.stopPropagation();
                          router.push(`/bug_tracker/${bug.bugId}`);
                        }}
                        variant="outlined"
                      >
                        View
                      </Button>
                      <IconButton
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedBug({ ...bug });
                          handleBugMenuOpen(event);
                        }}
                        aria-label="more"
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
            {emptyRows > 0 && (
              <TableRow
                style={{
                  height: 53 * emptyRows,
                }}
              >
                <TableCell colSpan={8} />
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 20]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </>
  );
};

export default BugTable;
