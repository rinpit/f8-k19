import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Products from "./pages/Products"
import HomePage from './pages/index.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <HomePage />
      </>
    ),
  },
  {
    path: "/products",
    element: (
      <>
        <Products />
      </>
    ),
  },
]);



createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
  // <StrictMode>
  //   <App />
  // </StrictMode>,
)
