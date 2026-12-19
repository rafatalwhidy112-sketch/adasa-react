import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Componentes/Layout/Layout";
import Home from "./Componentes/Home/Home";
import Blog from "./Componentes/Blog/Blog";
import ArticleDetails from "./Componentes/ArticleDetails/ArticleDetails";
import About from "./Componentes/About/About";
import NotFound from "./Componentes/NotFound/NotFound";

function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "blog", element: <Blog /> },
        { path: "blog/:slug", element: <ArticleDetails /> },
        { path: "about", element: <About /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;