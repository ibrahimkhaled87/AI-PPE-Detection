import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './pages/App';
import Dashboard from './pages/Dashboard';

import {
  createHashRouter,
  RouterProvider,
} from "react-router-dom";

const router = createHashRouter([
  {
    path: "",
    element: <App />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
]);




const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);