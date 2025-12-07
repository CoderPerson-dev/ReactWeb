import React from "react";
import { Input, DatePicker, Space, Tabs, Form, Button } from "antd";
import { UserOutlined } from "@ant-design/icons";

const onChange = (key) => {
  console.log(key);
};

const items = [
  {
    key: "1",
    label: "General",
    children: (
      <div>
        <Button type="primary" style={{ marginRight: "8px" }}>
          Save Changes
        </Button>
        <Button>Cancel</Button>
      </div>
    ),
  },
  {
    key: "2",
    label: "Profile",
    children: (
      <div>
        <div >
            User Profile
        </div>
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          autoComplete="off"
        >
          <Form.Item
            name="username"
          >
            <Input placeholder="Username"/>
          </Form.Item>
          <Form.Item
            name="password"
          >
            <Input.Password placeholder="Password"/>
          </Form.Item>
        </Form>
      </div>
    ),
  },
];

const AntdInputs = () => (
    <div style={{padding: "24px"}}>
        <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
);

export default AntdInputs;