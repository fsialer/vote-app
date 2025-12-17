import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainPage from "../pages/MainPage";
import VotePage from "../pages/VotePage";
import ResultPage from "../pages/ResultPage";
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
    }
])

const MyRouter = () => <RouterProvider router={router} />;

export default MyRouter