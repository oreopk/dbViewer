
import { TextField } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

type Connection = {
  host: string;
  port: string;
  database: string;
  user: string;
  password: string;
};

type Props = {
  connection: Connection;
  onChange: (value: Connection) => void;
};

export default function ConnectionForm({ connection, onChange }: Props) {
  return (
<Box
  sx={{
    display: "flex",
    gap: 2,
    width: "100%",
  }}
>
  <TextField
    label="Хост"
    size="small"
    value={connection.host}
onChange={(e) =>
  onChange({ ...connection, host: e.target.value })
}
  />

  <TextField
    label="Порт"
    size="small"
    value={connection.port}
onChange={(e) =>
  onChange({ ...connection, port: e.target.value })
}
  />

  <TextField
    label="Название базы"
    size="small"
    value={connection.database}
 onChange={(e) =>
  onChange({ ...connection, database: e.target.value })
}
  />

  <TextField
    label="Пользователь"
    size="small"
    value={connection.user}
onChange={(e) =>
  onChange({ ...connection, user: e.target.value })
}
  />

  <TextField
    label="Пароль"
    type="password"
    size="small"
    value={connection.password}
onChange={(e) =>
  onChange({ ...connection, password: e.target.value })
}

  />

<Button
  type="button"
  variant="contained"
>
  Подключиться
</Button>

</Box>

  );
}
