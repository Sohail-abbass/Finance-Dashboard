import React, { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { Table, Modal, Tooltip, Form, Input, Button, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { rootStore } from "../../store/rootStore";
import { Select, Divider } from "antd";
const { Option } = Select;

const SalesChart = observer(() => {
  const { employees } = rootStore;

  useEffect(() => {
    employees.fetchEmployeesSalary();
  }, []);

  const { filteredEmployees, setSearchQuery, setSalaryRange } = employees;
  const salaryTotalCollection = employees.getTotalSalaryCollection();
  const data = filteredEmployees.slice();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [form] = Form.useForm();

  const [customMin, setCustomMin] = useState("");
  const [customMax, setCustomMax] = useState("");
  const [selectedPreset, setSelectedPreset] = useState("filter range");

  const handleAction = (record, type) => {
    setModalType(type);
    setSelectedRecord(record);
    if (type === "edit") {
      form.setFieldsValue(record);
    }
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSelectedRecord(null);
    setModalType("");
    form.resetFields();
  };

  const handleDelete = () => {
    employees.removeEmployee(selectedRecord.id);
    message.success("Employee deleted successfully");
    closeModal();
  };

  const handleEditSubmit = () => {
    form.validateFields().then((values) => {
      employees.updateEmployee(selectedRecord.id, values);
      message.success("Employee updated successfully");
      closeModal();
    });
  };



  const handleCustomApply = () => {
    const min = customMin ? Number(customMin) : 0;
    const max = customMax ? Number(customMax) : Infinity;
    setSalaryRange(min, max);
    setSelectedPreset(""); 
  };

  const columns = data.length
    ? [
        ...Object.keys(data[0]).map((key) => ({
          title: key.charAt(0).toUpperCase() + key.slice(1),
          dataIndex: key,
          key,
        })),
        {
          title: "Actions",
          key: "actions",
          render: (_, record) => (
            <>
              <Tooltip title="Edit">
                <EditOutlined
                  onClick={() => handleAction(record, "edit")}
                  style={{
                    marginRight: 10,
                    color: "#1890ff",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
              <Tooltip title="Delete">
                <DeleteOutlined
                  onClick={() => handleAction(record, "delete")}
                  style={{ color: "#ff4d4f", cursor: "pointer" }}
                />
              </Tooltip>
            </>
          ),
        },
      ]
    : [];

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Employee Salary Table</h2>

      <input
        type="text"
        placeholder="Search by name..."
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          padding: "10px",
          border: "2px solid gray",
          marginBottom: 10,
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          alignItems: "center",
          marginBottom: 20,
          width: "400px"
        }}
      >
         <Select
      style={{ width: "280px",height:"50px"}}
      value={selectedPreset}
      onChange={(value) => {
        setSelectedPreset(value);
        const [min, max] = value.split("-").map(Number);
        setSalaryRange(min, max);
      }}
      dropdownRender={(menu) => (
        <>
          {menu}
          <Divider style={{ margin: '8px 0' }} />
          <div style={{ padding: '8px 12px' }}>
            <Input
              placeholder="From"
              type="number"
              value={customMin}
              onChange={(e) => setCustomMin(e.target.value)}
              style={{ width: 100, marginRight: 8 }}
            />
            <Input
              placeholder="To"
              type="number"
              value={customMax}
              onChange={(e) => setCustomMax(e.target.value)}
              style={{ width: 100, marginRight: 8 }}
            />
            <Button type="primary" size="small" onClick={handleCustomApply}>
              Apply
            </Button>
          </div>
        </>
      )}
    >
      <Option value="0-Infinity">All Salaries</Option>
      <Option value="50000-100000">50K - 100K</Option>
      <Option value="100000-500000">100K - 500K</Option>
    </Select>

      </div>

      <Table
        columns={columns}
        dataSource={data}
        bordered
        pagination={false}
        rowKey="id"
        summary={() => (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0} colSpan={3}>
              <strong>Total Salary Collection</strong>
            </Table.Summary.Cell>
            <Table.Summary.Cell index={3}>
              <strong>Rs. {salaryTotalCollection.toLocaleString()}</strong>
            </Table.Summary.Cell>
          </Table.Summary.Row>
        )}
      />

      <Modal
        open={isModalVisible}
        onCancel={closeModal}
        title={modalType === "edit" ? "Edit Employee" : "Confirm Delete"}
        footer={
          modalType === "edit"
            ? [
                <Button key="cancel" onClick={closeModal}>
                  Cancel
                </Button>,
                <Button key="submit" type="primary" onClick={handleEditSubmit}>
                  Save
                </Button>,
              ]
            : [
                <Button key="cancel" onClick={closeModal}>
                  Cancel
                </Button>,
                <Button key="delete" danger onClick={handleDelete}>
                  Delete
                </Button>,
              ]
        }
      >
        {modalType === "edit" ? (
          <Form form={form} layout="vertical">
            {Object.keys(selectedRecord || {}).map(
              (key) =>
                key !== "id" && (
                  <Form.Item
                    key={key}
                    name={key}
                    label={key.charAt(0).toUpperCase() + key.slice(1)}
                    rules={[
                      {
                        required: true,
                        message: `Please enter ${key}`,
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>
                )
            )}
          </Form>
        ) : (
          <p>
            Are you sure you want to delete{" "}
            <strong>{selectedRecord?.name}</strong>?
          </p>
        )}
      </Modal>
    </>
  );
});

export default SalesChart;
