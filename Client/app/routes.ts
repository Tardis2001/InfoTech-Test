import {
  type RouteConfig,
  index,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  route("login", "./routes/login.tsx"),
  route("dashboardAdmin", "./routes/dashboardAdmin.tsx"),
  route("dashboardAdmin/users", "./routes/Users.tsx"),
  route("dashboardAdmin/products", "./routes/Products.tsx"),

  route("dashboardUser", "./routes/dashboardUser.tsx"),
] satisfies RouteConfig;
