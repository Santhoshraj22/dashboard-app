import React, { useState } from "react";
import { Dropdown, Menu, Avatar, message } from "antd";
import { UserOutlined } from "@ant-design/icons";
import ProfileModal from "./ProfileModal";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [modalVisible, setModalVisible] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    message.success("Logged out successfully");
    navigate("/");
  };

  const menu = (
    <Menu>
      <Menu.Item key="profile" onClick={() => setModalVisible(true)}>
        Profile
      </Menu.Item>
      <Menu.Item key="logout" onClick={handleLogout}>
        Logout
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="flex justify-between items-center p-4 bg-gray-100 shadow-md">
      <div className="text-xl font-bold">My Dashboard Logo</div>

      <Dropdown overlay={menu} placement="bottomRight">
        <Avatar size="large" icon={<UserOutlined />} className="cursor-pointer" />
      </Dropdown>

      <ProfileModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </div>
  );
}
