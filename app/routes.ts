import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { appRoutes } from "./routes/routes.constants";

const { public: publicRoutes } = appRoutes

export default [
    index(publicRoutes.home.file),
    route(publicRoutes.charts.url, publicRoutes.charts.file),
] satisfies RouteConfig;
