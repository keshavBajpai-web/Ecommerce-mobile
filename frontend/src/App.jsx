import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router'
import "./App.css"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import ProductDetails from "./pages/ProductDetails"
import Checkout from './pages/Checkout'
import CheckoutAddress from './pages/CheckoutAddress'

import ProductList from "./admin/ProductList"
import EditProduct from "./admin/EditProduct"
import AddProduct from "./admin/AddProduct"
import Navbar from './component/Navbar'
import Order from './pages/Order'

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}


const App = () => {

  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/login", element: <Login /> },
        { path: "/Signup", element: <Signup /> },
        { path: "/cart", element: <Cart /> },
        { path: "/productDetails/:userId", element: <ProductDetails /> },
        { path: "/checkout", element: <Checkout /> },
        { path: "/checkoutAddress", element: <CheckoutAddress /> },
        { path: "/order/:id", element: <Order /> },

        { path: "/productList", element: <ProductList /> },
        { path: "EditProduct/:id", element: <EditProduct /> },
        { path: "AddProduct", element: <AddProduct /> }
      ]
    }
  ])
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
