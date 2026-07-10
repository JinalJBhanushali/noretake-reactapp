// ExportToExcel.js
import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { db, collection, getDocs } from "../firebase";

const ExportToExcel = () => {
  const exportData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const data = [];

      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });

      // Convert to worksheet and workbook
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Data");

      // Convert workbook to blob
      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      const blob = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      saveAs(blob, "response.xlsx");
    } catch (error) {
      console.error("Error exporting data: ", error);
    }
  };

  return <button onClick={exportData}>Export to Excel</button>;
};

export default ExportToExcel;
