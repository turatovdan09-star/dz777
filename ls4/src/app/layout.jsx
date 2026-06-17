import { useQueryClient } from "@tanstack/react-query";
import { Button, Layout as AntLayout, Space, Typography, message } from "antd";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const navItems = [
  { path: "/", label: "Главная" },
  { path: "/basket", label: "Корзина" },
  { path: "/orders", label: "Заказы" },
  { path: "/favorites", label: "Избранное" },
];

export function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAuth, setIsAuth] = useState(() => Boolean(localStorage.getItem("accessToken")));

  useEffect(() => {
    const syncAuth = () => setIsAuth(Boolean(localStorage.getItem("accessToken")));

    window.addEventListener("auth-change", syncAuth);
    window.addEventListener("storage", syncAuth);

    return () => {
      window.removeEventListener("auth-change", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("accessToken");
    window.dispatchEvent(new Event("auth-change"));
    queryClient.clear();
    setIsAuth(false);
    message.success("Вы вышли из аккаунта");
    navigate("/");
  };

  return (
    <AntLayout className="app-layout">
      <AntLayout.Header className="app-header">
        <Typography.Title level={3} className="app-logo">
          FUT OnlineShop
        </Typography.Title>

        <Space wrap>
          {navItems.map((item) => (
            <Link key={item.path} to={item.path}>
              <Button type={pathname === item.path ? "primary" : "default"}>
                {item.label}
              </Button>
            </Link>
          ))}

          {isAuth ? (
            <Button danger onClick={logout}>
              Выйти
            </Button>
          ) : (
            <Link to="/auth">
              <Button type={pathname === "/auth" ? "primary" : "default"}>
                Войти
              </Button>
            </Link>
          )}
        </Space>
      </AntLayout.Header>

      <AntLayout.Content className="app-content">
        <Outlet />
      </AntLayout.Content>
    </AntLayout>
  );
}
