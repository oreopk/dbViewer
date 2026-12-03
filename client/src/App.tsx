import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Loader from "./components/Loader";
import TextField from "@mui/material/TextField";
import ConnectionForm from "./components/ConnectionForm";

import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Typography,
} from "@mui/material";

function App() {
  const [table, setTable] = useState<TableInfo[] | null>(null);
  const [row, setRow] = useState<Record<string, unknown>[] | null>(null);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [connection, setConnection] = useState({
    host: "",
    port: "",
    database: "",
    user: "",
    password: "",
  });



  type TableInfo = {
    table_fullname: string;
  };

  const getRow = (tableName: string) => {
    setLoading(true);
    setSelectedTable(tableName);
    fetch(`/api/table/row/${tableName}`)
      .then((response) => response.json())
      .then((data) => {
        setRow(data);
      })
      .catch((error) => console.error("Error fetching data:", error))
      .finally(() => setLoading(false));
  };

useEffect(() => {
  fetch("/api/connection")
    .then((response) => response.json())
    .then((data) => {
      setConnection({
        host: data.host ?? "",
        port: String(data.port ?? ""),
        database: data.database ?? "",
        user: data.user ?? "",
        password: "",
      });
    })
    .catch((error) => console.error("Error fetching data:", error))
}, []);


  useEffect(() => {
    setLoading(true);
    fetch("/api/tables")
      .then((response) => response.json())
      .then((data) => setTable(data))
      .catch((error) => console.error("Error fetching data:", error))
      .finally(() => setLoading(false));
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
<ConnectionForm
  connection={connection}
  onChange={setConnection}
/>


      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {table?.map((table) => {
          return (
            <Button
              variant={
                selectedTable === table.table_fullname
                  ? "contained"
                  : "outlined"
              }
              key={table.table_fullname}
              onClick={() => getRow(table.table_fullname)}
            >
              {table.table_fullname}
            </Button>
          );
        })}
      </Box>
      {loading && <Loader />}
      {!loading && (
        <>
          {row !== null && row.length === 0 && (
            <Typography
              color="text.secondary"
              sx={{ p: 3, textAlign: "center" }}
            >
              Нет записей.
            </Typography>
          )}

          <TableContainer component={Paper} sx={{ maxHeight: "70vh" }}>
            <Table size="small" stickyHeader>
              <TableHead sx={{ bgcolor: "grey.100" }}>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell key={column}>{column}</TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {row?.map((record, index) => (
                  <TableRow hover={true} key={index}>
                    {columns.map((column) => (
                      <TableCell key={column}>
                        {String(record[column])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
}

export default App;
