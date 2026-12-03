import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
} from "@mui/material";

function App() {
  const [table, setTable] = useState<TableInfo[] | null>(null);
  const [row, setRow] = useState<Record<string, unknown>[] | null>(null);

  type TableInfo = {
    table_fullname: string;
  };

  const getRow = (tableName: string) => {
    fetch(`/api/table/row/${tableName}`)
      .then((response) => response.json())
      .then((data) => {
        setRow(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    fetch("/api/tables")
      .then((response) => response.json())
      .then((data) => setTable(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  let columns: string[] = [];

  if (row && row.length > 0) {
    columns = Object.keys(row[0]);
  }

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "32px 24px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <pre>
        {table
          ? table.map((table) => {
              return (
                <Button
                  variant="contained"
                  key={table.table_fullname}
                  onClick={() => getRow(table.table_fullname)}
                >
                  {table.table_fullname}
                </Button>
              );
            })
          : "Loading..."}
      </pre>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column}>{column}</TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {row
              ? row.map((record, index) => (
                  <TableRow key={index}>
                    {columns.map((column) => (
                      <TableCell key={column}>
                        {String(record[column])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : null}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default App;
