import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "../style/Feature.css";
import { useSelector } from "react-redux";
import {
  FaArrowLeft,
  FaArrowRight,
  FaTachometerAlt,
  FaBoxes,
  FaTags,
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaClipboardList,
} from "react-icons/fa";
import { all_routes } from "./router/all_routers";

const Feature = () => {
  const route = all_routes;
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { cartItems } = useSelector((state) => state.productCart);
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.userModule.auth);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: route.adminDashboard,
    },
    { name: "Products", icon: <FaBoxes />, path: route.product },
    { name: "Orders", icon: <FaClipboardList />, path: route.order },
    { name: "Users", icon: <FaUser />, path: route.user },
  ];

  return (
    <div className={`app-container ${sidebarOpen ? "" : "sidebar-closed"}`}>
      {/*======= Sidebar ============*/}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>{sidebarOpen ? "E-Commerce" : "Ecom"}</h3>
          <button
            className="toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <FaArrowLeft /> : <FaArrowRight />}
          </button>
        </div>
        <nav>
          <ul>
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <Link to={item.path} className="sidebar-link">
                  <span className="menu-icon">{item.icon}</span>
                  {sidebarOpen && (
                    <span className="menu-text">{item.name}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/*========= Main Content =============*/}
      <div className="main-content">
        {/*======= Header =================*/}
        <header className="header">
          <div className="header-left">
            <button
              className="toggle-btn-mobile"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <FaArrowLeft /> : <FaArrowRight />}
            </button>
            <h2>Welcome, {user?.name || "Guest"}!</h2>
          </div>
          <div className="header-center">
            <div className="search-bar">
              <input type="text" placeholder="Search products, orders..." />
              <button className="search-btn">
                <FaSearch />
              </button>
            </div>
          </div>
          <div className="header-right">
            <button
              className="cart-btn"
              title="Your Cart"
              onClick={() => navigate(route.orderCart)} 
            >
              <FaShoppingCart />
              <span className="cart-count">{cartCount}</span>
            </button>
            {user && (
              <div className="user-info">
                <div className="avatar">{user.name.charAt(0)}</div>
                {sidebarOpen && (
                  <div className="user-details">
                    <div className="user-name">{user.name}</div>
                    <div className="user-role">{user.role}</div>
                  </div>
                )}
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/*=========== Content ============*/}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Feature;
