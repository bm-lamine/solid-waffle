import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [index("routes/home.tsx")]),
  ...prefix("dashboard", [index("routes/dashboard/index.tsx")]),
  ...prefix("auth", [route("/sign-in", "routes/auth/sign-in.tsx")]),
  ...prefix("api", [route("/auth/*", "routes/auth/api.$.ts")]),
] satisfies RouteConfig;
