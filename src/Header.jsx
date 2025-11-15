import React from "react";
import { Layout, Menu, Button } from "antd";
import { HomeOutlined, InfoCircleOutlined, PhoneOutlined } from "@ant-design/icons";

const { Header } = Layout;

export default function AppHeader() {
  const items = [
    { key: "home", icon: <HomeOutlined />, label: "Home" },
    { key: "about", icon: <InfoCircleOutlined />, label: "About" },
    { key: "contact", icon: <PhoneOutlined />, label: "Contact" },
  ];

  return (
    <Header className="bg-gray-800 flex justify-between items-center px-6">
      <div className="text-white text-2xl font-bold">MyWebsite</div>
      
      <Menu
      theme
        mode="horizontal"
        defaultSelectedKeys={["home"]}
        items={items}
        className="bg-gray-800 flex-1 justify-center"
      />
      
      <Button type="primary" className="ml-4">
        Login
      </Button>
    </Header>
  );
}
