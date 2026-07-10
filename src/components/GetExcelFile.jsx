// App.js
import React from "react";
import ExportToExcel from "./ExportToExcel";

const GetExcelFile = () => {
  return (
    <div className="App">
      <h1>Export Firebase Data</h1>
      <ExportToExcel />
    </div>
  );
}

export default GetExcelFile;
