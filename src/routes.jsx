import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import UserList from "./pages/UsersList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/lista-de-usuarios",
    element: <UserList />,
  },
]);

export default router;
