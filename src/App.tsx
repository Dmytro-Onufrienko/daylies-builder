import Layout from "./Layout";
import { CssBaseline } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3";
import { StrictMode } from "react";

function App() {
  return (
    <StrictMode>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <CssBaseline />
        <Layout />
      </LocalizationProvider>
    </StrictMode>
  );
}

export default App;
