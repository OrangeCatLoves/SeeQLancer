import { BugType, ORDER } from "@/types";
import {
  TableHead,
  TableRow,
  TableCell,
  Checkbox,
  TableSortLabel,
  Box,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";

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
    id: "testId",
    disablePadding: true,
    label: "TEST ID",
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
    id: "stackTrace",
    disablePadding: false,
    label: "ERROR",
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

export default function BugTableHeader(props: TableHeaderProps) {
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
          />
        </TableCell>
        {headerCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={"left"}
            padding={headCell.disablePadding ? "none" : "normal"}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            {headCell.id !== "actions" &&
            headCell.id !== "isActive" &&
            headCell.id !== "stackTrace" ? (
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
