import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./UsersService/pages/LoginPage";
import RegisterPage from "./UsersService/pages/RegisterPage";
import ProfilePage from "./UsersService/pages/ProfilePage";

const router = createBrowserRouter([
    { path: "/login", element: <LoginPage /> },
    { path: "/register", element: <RegisterPage /> },
    { path: "/profile", element: <ProfilePage /> },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}
