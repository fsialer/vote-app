import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "../pages/MainPage";
import VotePage from "../pages/VotePage";
import ResultPage from "../pages/ResultPage";
import Error404 from "../pages/Error404";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainPage />
    },
    {
        path: "/pool/:id",
        element: <VotePage />
    },
    {
        path: "/result/:id",
        element: <ResultPage />
    },
    {
        path: "*",
        element: <Error404 />
    }
])

const MyRouter = () => <RouterProvider router={router} />;

export default MyRouter