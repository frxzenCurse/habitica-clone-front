import { ErrorPage } from "../../pages/404/index.ts";
import { AuthPage } from "../../pages/auth/index.ts";
import { MainPage } from "../../pages/main/index.ts";
import { StatisticsPage } from "../../pages/statistics/index.ts";
import { routes } from "../../shared/config";

export const openRoutes = [
  {
    path: routes.AUTH,
    element: <AuthPage />,
  },
  {
    path: routes.ERROR,
    element: <ErrorPage />,
  },
]

export const appRoutes = [
  {
    path: routes.MAIN,
    element: <MainPage />,
  },
  {
    path: routes.STATISTICS,
    element: <StatisticsPage />,
  },
]
