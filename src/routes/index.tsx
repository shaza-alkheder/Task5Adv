import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root";
import BlogPage from "../pages/BlogPage";
import NewsletterPage from "../pages/NewsletterPage";
import BlogDetails from "../pages/BlogDetailsPage";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                index: true,
                element: <BlogPage />,
            },
            {
                path: "projects",
                element: <div>Projects Page</div>,
            },
            {
                path: "about",
                element: <div>About Page</div>,
            },
            {
                path: "newsletter",
                element: <NewsletterPage />,
            },
            {
                path: "blog/:id",
                element: <BlogDetails />,
            },
        ],
    }
])