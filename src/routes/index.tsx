/* eslint-disable react-refresh/only-export-components */
import React from "react";
import PathConstants from "./pathConstants";

const HomePage = React.lazy(() => import("../pages/home"));
const LoginPage = React.lazy(() => import("../pages/login"));
const routes = [
  { path: PathConstants.HOME, element: <HomePage /> },
  {
    path: PathConstants.LOGIN,
    element: <LoginPage />,
  },
];
export default routes;
