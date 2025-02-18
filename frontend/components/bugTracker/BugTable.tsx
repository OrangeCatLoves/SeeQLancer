import theme from "@/theme";
import { BugType, ORDER } from "@/types";
import {
  TableHead,
  TableRow,
  TableCell,
  Checkbox,
  TableSortLabel,
  Box,
  Button,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableContainer,
  TablePagination,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { visuallyHidden } from "@mui/utils";
import BugLabel from "../common/BugLabel";

function descendingComparator<T extends BugType>(a: T, b: T, orderBy: keyof T) {
  if (orderBy === "label") {
    // if orderBy is "label", compare the nested string value
    const aLabel = a.label?.value.toLowerCase() ?? "";
    const bLabel = b.label?.value.toLowerCase() ?? "";
    if (bLabel < aLabel) return -1;
    if (bLabel > aLabel) return 1;
return 0;
  }
  if (orderBy === "bugId") {
    // compare test ID istead so data from the same test are grouped together
    orderBy = "testId";
  }
  // otherwise, compare the direct property
  const aVal = a[orderBy] as string | number;
  const bVal = b[orderBy] as string | number;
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

interface HeaderCell {
  disablePadding: boolean;
  id: keyof BugType | "actions";
  label: string;
}

const headerCells: readonly HeaderCell[] = [
  {
    id: "bugId",
    disablePadding: true,
    label: "BUG ID",
  },
  {
    id: "isActive",
    disablePadding: false,
    label: "STATUS",
  },
  {
    id: "label",
    disablePadding: false,
    label: "LABEL",
  },
  {
    id: "severity",
    disablePadding: false,
    label: "SEVERITY",
  },
  {
    id: "actions",
    disablePadding: false,
    label: "ACTIONS",
  },
];

interface TableHeaderProps {
  numSelected: number;
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: keyof BugType
  ) => void;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order: ORDER;
  orderBy: string;
  rowCount: number;
}

function EnhancedTableHeader(props: TableHeaderProps) {
  const {
    onSelectAllClick,
    order,
    orderBy,
    numSelected,
    rowCount,
    onRequestSort,
  } = props;
  const createSortHandler =
    (property: keyof BugType) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };
  return (
    <TableHead>
      <TableRow sx={{ height: "53px" }}>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              "aria-label": "select all data",
            }}
          />
        </TableCell>
        {headerCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={"left"}
            padding={headCell.disablePadding ? "none" : "normal"}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            {headCell.id !== "actions" && headCell.id !== "isActive" ? (
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : "asc"}
                onClick={createSortHandler(headCell.id)}
              >
                {headCell.label}
                {orderBy === headCell.id ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === "desc"
                      ? "sorted descending"
                      : "sorted ascending"}
                  </Box>
                ) : null}
              </TableSortLabel>
            ) : (
              headCell.label
            )}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

interface BugTableProps {
  data: BugType[];
  selectedRows: readonly string[];
  setSelectedRows: Dispatch<SetStateAction<readonly string[]>>;
  currentPage: number;
  setCurrentPage: Dispatch<SetStateAction<number>>;
}

const BugTable: React.FC<BugTableProps> = ({
  data,
  selectedRows,
  setSelectedRows,
  currentPage,
  setCurrentPage,
}) => {
  const [order, setOrder] = useState<ORDER>(ORDER.ASCENDING);
  const [orderBy, setOrderBy] = useState<keyof BugType>("isActive");
  const [rowsPerPage, setRowsPerPage] = useState(10);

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

  const handleRowClick = (_: React.MouseEvent<unknown>, id: string) => {
    const selectedIndex = selectedRows.indexOf(id);
    let newSelected: readonly string[] = [];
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

  return (
    <>
      <TableContainer>
        <Table size="small" aria-labelledby="tableTitle">
          <EnhancedTableHeader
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
                    <Typography
                      variant="body2"
                      color={theme.palette.text.secondary}
                    >
                      Test {bug.testId}
                    </Typography>
                  </TableCell>
                  <TableCell align="left">
                    {bug.isActive ? "Active" : "Resolved"}
                  </TableCell>
                  <TableCell align="left">
                    <Tooltip title={bug.label?.description ?? ""}>
                      {bug.label ? (
                        <BugLabel label={bug.label} />
                      ) : (
                        <Typography>-</Typography>
                      )}
                    </Tooltip>
                  </TableCell>
                  <TableCell align="left">{bug.severity}</TableCell>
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
                        }}
                        variant="outlined"
                      >
                        View
                      </Button>
                      <IconButton
                        onClick={(event) => {
                          event.stopPropagation();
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
                <TableCell colSpan={6} />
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
