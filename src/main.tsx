// react 必要的两个核心包
import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router-dom";
//导入项目根组件
import App from "./App";
import "bootstrap/dist/css/bootstrap.css";
import "./main.css";
import ArticleDetail from "./components/msg/ArticleDetail";
import Mc from "./components/mmm/Mc";
import "./components/mmm/toast.css"; // 导入 Toast 样式

// 1. 创建一个永远存在的根布局组件
const RootLayout = () => {
  // 获取当前的路由路径信息
  const location = useLocation();
  // 判断当前是否在首页（根路径 "/"）
  const isHomePage = location.pathname === "/";

  // 👇 核心 1：定义状态，默认允许显示（只有点过卸载才变成 false）
  const [isMcMounted, setIsMcMounted] = useState(true);
  // 👇 新增：管理 Toast 提示的状态
  const [toastMsg, setToastMsg] = useState("");

  const handleUninstall = () => {
    // 执行卸载逻辑，例如清理数据、重置状态等
    setIsMcMounted(false);

    setToastMsg("uninstall successful!"); // 显示提示信息

    console.log("卸载成功！");
    // 3. 1.5 秒后自动关闭提示
    setTimeout(() => {
      setToastMsg("");
    }, 1500);
  };

  return (
    <>
      {/* 始终渲染 MC，但通过给外层加 style 来控制它是否在视觉上隐藏 */}
      <div style={{ display: isHomePage ? "block" : "none" }}>
        {/* <Mc onUninstall={handleUninstall} /> */}
        {isMcMounted && <Mc onUninstall={handleUninstall} />}
      </div>

      <Outlet />

      {/* 👇 渲染 Toast 提示框（只有当 toastMsg 有值时才会显示） */}
      {toastMsg && (
        <div className="toast-notification">
          {toastMsg}
        </div>
      )}
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        // 👇 核心：:id 是一个占位符，代表任何文章 ID
        path: "/article/:id",
        element: <ArticleDetail />,
      },
    ],
  },
]);

// 把App根组件渲染到id为root的组件中、dom节点中
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
