import { createBrowserRouter } from "react-router-dom";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";


 export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home/>
    },
    {
        path: "login",
        element: <Login/>
    },
    {
        path: "signup",
        element: <SignUp/>
    },
    {
        path: "forgotpassword",
        element: <ForgotPassword/>
    },
])