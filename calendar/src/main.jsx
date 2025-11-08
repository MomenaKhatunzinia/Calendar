import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from "./routes/root.jsx"
import ErrorPage from './error-page.jsx';
import CalendarPage from './Pages/calendarPage.jsx';
import HomePage from './Pages/home.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element:<HomePage />,
    errorElement: <ErrorPage ></ErrorPage>
  },
    {
    path: "/page",
    element:<CalendarPage></CalendarPage>,
    errorElement: <ErrorPage ></ErrorPage>
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)
