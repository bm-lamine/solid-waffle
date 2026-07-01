import {
  type RouteConfig,
  index,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  ...prefix("auth", [route("/sign-in", "routes/auth/sign-in.tsx")]),
  ...prefix("api", [route("/auth/*", "routes/api/better-auth.ts")]),
] satisfies RouteConfig;
