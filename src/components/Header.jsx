import React, { useState, useEffect } from "react";
import { Layout, Menu, Button } from "antd";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  HomeOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
    CalendarOutlined,
    WechatWorkOutlined
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;

export default function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // Get current menu key from URL path
  const getCurrentKey = () => {
    const path = location.pathname;
    if (path === "/" || path === "/home") return "home";
    if (path === "/chatbot") return "chatbot";
    if (path === "/events") return "events";
    if (path === "/roadmap") return "roadmap";
    return "home";
  };

  const [current, setCurrent] = useState(getCurrentKey());

  useEffect(() => {
    setCurrent(getCurrentKey());
  }, [location.pathname]);

  const onClick = (e) => {
    setCurrent(e.key);
    // Navigate to the corresponding route
    if (e.key === "home") navigate("/home");
    if (e.key === "chatbot") navigate("/chatbot");
    if (e.key === "events") navigate("/events");
    if (e.key === "roadmap") navigate("/roadmap");
  };

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  const menuItems = [
    { label: "Home", key: "home", icon: <HomeOutlined /> },
    { label: "Chat Bot", key: "chatbot", icon: <InfoCircleOutlined /> },
    { label: "Events", key: "events", icon:<CalendarOutlined /> },
    { label: "Road Map", key: "roadmap", icon: <WechatWorkOutlined /> },
  ];

  return (
    <Layout style={{ height: '100vh' }}>
      <Header style={{ background: '#001529', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>Carrer Spark</div>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleCollapsed}
          style={{
            fontSize: '18px',
            width: 48,
            height: 48,
            color: 'white',
          }}
        />
      </Header>
      
      <Layout>
        <Sider 
          width={250} 
          collapsedWidth={80}
          collapsed={collapsed}
          style={{ background: '#d7dadcff' }}
        >
          <Menu
            onClick={onClick}
            selectedKeys={[current]}
            mode="inline"
            theme="light"
            items={menuItems}
            style={{ height: '100%', borderRight: 0 }}
          />
        </Sider>
        
       <Content style={{ background: '#f0f2f5', overflow: 'auto' }}>
  <Outlet />
</Content>
      </Layout>
    </Layout>
  );
}