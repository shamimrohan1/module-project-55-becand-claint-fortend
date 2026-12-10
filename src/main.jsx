import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './Layouts/RootLayout.jsx';
import Home from './componets/Home/Home.jsx';
import AllProducts from './componets/AllProducts/AllProducts.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Register from './componets/Register/Register.jsx';
import MyProducts from './componets/MyProducts/MyProducts.jsx';
import MyBids from './componets/MyBids/MyBids.jsx';
import ProductDetails from './componets/ProductDetails/ProductDetails.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component:Home,
      },
      {
        path:'allProducts',
        Component:AllProducts,
      },
      {
        path:'Register',
        Component:Register,
      },
      {
        path:'myProducts',
        element:<MyProducts></MyProducts>,
      },
      {
        path:'myBids',
        element:<MyBids></MyBids>,
      },
      {
        path:'productDetails/:id',
        loader:({params}) => fetch(`http://localhost:3000/products/${params.id}`),
        Component:ProductDetails,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <AuthProvider>
     <RouterProvider router={router} />
  </AuthProvider>
  </StrictMode>,
)
