import React from "react";
import { Upload, Button, message, Space } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import { rootStore } from "../../store/rootStore";


const FileUploadButtons: React.FC = () => {
  const handleFileUpload = (file, type) => {
    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
      try {
        const result = e.target?.result;
        console.log("we have result bro",result);
        if (!result) throw new Error("No file content found");
        const workbook = XLSX.read(result, { type: "array" });
        console.log("the workbook look like this",workbook);
        const sheetName = workbook.SheetNames[0];
                console.log("the sheetName look like this",sheetName);


        const worksheet = workbook.Sheets[sheetName];
                console.log("the worksheet look like this",worksheet);

        const rawData = XLSX.utils.sheet_to_json(worksheet); // keep default behavior
        console.log("raw DATA:", rawData);

        // 🔻 Convert keys of each row to lowercase
        const normalizedData = rawData.map((row: Record<string, any>) => {
          const normalizedRow: Record<string, any> = {};
          for (const key in row) {
            if (Object.prototype.hasOwnProperty.call(row, key)) {
              normalizedRow[key.toLowerCase().trim()] = row[key];
            }
          }
          return normalizedRow;
        });

        console.log("Normalized Data:", normalizedData);



        if (!rawData.length) {
          alert("File is empty or invalid");
          return;
        }

        const cleanedData = normalizedData
          .filter((item) => {
            const hasName = typeof item.name === "string" && item.name.trim().length > 0;
            const hasPosition = typeof item.position === "string" && item.position.trim().length > 0;

            const salaryValue = typeof item.salary === "number"
              ? item.salary
              : parseFloat(String(item.salary).replace(/[^\d.]/g, ""));

            const hasSalary = !isNaN(salaryValue) && salaryValue > 0;

            return hasName && hasPosition && hasSalary;
          })
          .map((item, i) => ({
            id: Number(item.id) || i + 1,
            name: String(item.name).trim(),
            position: String(item.position).trim(),
            salary: typeof item.salary === "number"
              ? item.salary
              : parseFloat(String(item.salary).replace(/[^\d.]/g, "")),
          }));

        console.log("Cleaned data sample:", cleanedData.slice(0, 2));

        if (cleanedData.length === 0) {
          alert("No valid employee records found in file");
          return;
        }

        if (type === "salary") {
          rootStore.employees.setUploadedEmployees(cleanedData);
          message.success("Salary data uploaded!");
        } else {
          message.info("Other type not handled yet.");
        }
      } catch (err) {
        console.error("Error reading file:", err);
        message.error("Failed to process file");
      }
    };

    reader.readAsArrayBuffer(file);
    return false; 
  };

  return (
    <Space className="m-6">
      <Upload
        beforeUpload={(file) => handleFileUpload(file, "salary")}
        accept=".csv,.xlsx"
        showUploadList={false}
      >
        <Button type="primary" icon={<UploadOutlined />}>
          Upload Salary Data
        </Button>
      </Upload>
    </Space>
  );
};

export default FileUploadButtons;
