import { Route } from "react-router";
import { all_routes } from "./all_routers";
import AdminDashboard from "../dashboard/AdminDashboard";
import User from "../user/User";
import ProductPage from "../product/ProductPage";
import OrderSuccess from "../product/OrderSuccess";
import OrdersPage from "../order/OrdersPage";
import OrderFailed from "../order/OrderFailed";
import CartPage from "../order/CartPage";

const routes = all_routes;

export const PublicRoutes = [
  {
    path: routes.adminDashboard,
    element: <AdminDashboard />,
    route: Route,
    roles: ["Admin"],
  },
  {
    path: "/users",
    element: <User />,
    route: Route,
    roles: ["Admin"],
  },
  {
    path: routes.product,
    element: <ProductPage />,
    route: Route,
    roles: ["Admin", "User"],
  },
  {
    path: routes.productSuccess,
    element: <OrderSuccess />,
    route: Route,
    roles: ["Admin", "User"],
  },
  {
    path: routes.orderFaild,
    element: <OrderFailed />,
    route: Route,
    roles: ["Admin", "User"],
  },
  {
    path: routes.order,
    element: <OrdersPage />,
    route: Route,
    roles: ["Admin", "User"],
  },
  {
    path: routes.orderCart,
    element: <CartPage />,
    route: Route,
    roles: ["Admin", "User"],
  },
];
