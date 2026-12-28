import type { RouterProps } from "@/shared/types";
import { matchPath, useRoute } from "./routerConfig";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const stripBase = (pathname: string) => {
  if (BASE && pathname.startsWith(BASE)) {
    return pathname.slice(BASE.length) || "/";
  }
  return pathname;
};

export const Router = (props: RouterProps) => {
  const { routes } = props;
  const path = stripBase(useRoute());

  for (const route in routes) {
    const params = matchPath(path, route);

    if (params) {
      const Page = routes[route];

      return <Page params={params} />;
    }
  }

  const NotFound = routes["*"];

  return <NotFound />;
};

export default Router;
