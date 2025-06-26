import React from "react";
import { Upload, Button, message, Space } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";
import { rootStore } from "../../store/rootStore";

const SalesUploadButtons: React.FC = () => {
  const handleUploading = (file: File, type: string) => {
    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
      try {
        const result = e.target?.result;
        if (!result) throw new Error("No file content found");

        const workbook = XLSX.read(result, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rawData = XLSX.utils.sheet_to_json(worksheet);
        console.log("Raw DATA:", rawData);

        const normalizedData = rawData.map((row: any) => {
          const normalized: Record<string, any> = {};
          for (const key in row) {
            normalized[key.toLowerCase().trim()] = row[key];
          }
          return normalized;
        });

        const cleanedData = normalizedData
          .filter((item) => {
            const validBranch = typeof item.branchid === "string" && item.branchid.trim();
            const validName = typeof item.name === "string" && item.name.trim();
            const validLocation = typeof item.location === "string" && item.location.trim();
            const validMonth = typeof item.month === "string" && item.month.trim();

            const sales = typeof item.sales === "number" ? item.sales : parseFloat(item.sales);
            const cost = typeof item.cost === "number" ? item.cost : parseFloat(item.cost);

            return (
              validBranch &&
              validName &&
              validLocation &&
              validMonth &&
              !isNaN(sales) &&
              !isNaN(cost)
            );
          })
          .map((item, i) => ({
            id: i + 1,
            branchId: item.branchid,
            name: item.name,
            location: item.location,
            month: item.month,
            sales:
              typeof item.sales === "number"
                ? item.sales
                : parseFloat(String(item.sales).replace(/[^\d.]/g, "")),
            cost:
              typeof item.cost === "number"
                ? item.cost
                : parseFloat(String(item.cost).replace(/[^\d.]/g, "")),
          }));

        console.log("Cleaned Sales Data:", cleanedData.slice(0, 2));

        if (cleanedData.length === 0) {
          message.error("No valid sales records found.");
          return;
        }

        rootStore.sales.setUploadedSales(cleanedData);
        message.success("Sales data uploaded!");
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
    beforeUpload={(file) => handleUploading(file, "sales")}
    accept=".csv,.xlsx"
    showUploadList={false}
  >
    <Button
      type="primary"
      icon={<UploadOutlined />}
      style={{ padding: "12px 24px", borderRadius: "8px" }}
      className="px-6 py-2 text-base"
    >
      Upload Sales Data
    </Button>
  </Upload>
</Space>

  );
};

export default SalesUploadButtons;
