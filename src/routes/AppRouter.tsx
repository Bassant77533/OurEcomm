 
import { lazy  } from 'react';
import {createBrowserRouter, RouterProvider } from "react-router-dom"
const MainLayout = lazy(()=> import('.././layouts/MainLayout/MainLayout'))
 const Home = lazy(() => import('../pages/Home'));
 const Categories = lazy(() => import('../pages/Categories'));
 const AboutUs = lazy(() => import('../pages/AboutUs'));
 const Products = lazy(() => import('../pages/Products'));
 const Login = lazy(() => import('../pages/Login'));
 const Register = lazy(() => import('../pages/Register'));
 const Error = lazy(() => import('../pages/Error'));  
 const Orders = lazy(()=> import("../pages/Orders"))
 const Account = lazy(()=> import("../pages/Account"))
 const ProfileLayout = lazy(()=>import ("../components/common/layout/ProfileLayout/ProfileLayout"))
import Cart from '../pages/Cart';
import Wishlist from '../pages/Wishlist';
import PageSuspense from '../components/feedback/PageSuspense';
import ProtectedRoute from '../Auth/ProtectedRoute';


const router = createBrowserRouter([
  {
    path: "/",
    element: <PageSuspense><MainLayout /></PageSuspense>,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <PageSuspense><Home /></PageSuspense>
      },
      {
        path: "cart",
        element: <PageSuspense><Cart /></PageSuspense>
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRoute>
            <PageSuspense><Wishlist /></PageSuspense>
          </ProtectedRoute>
        )
      },
      {
        path: "categories",
        element: <PageSuspense><Categories /></PageSuspense>
      },
      {
        path: "about-us",
        element: <PageSuspense><AboutUs /></PageSuspense>
      },
      {
        path: "categories/products/:prefix",
        element: <PageSuspense><Products /></PageSuspense>,
        loader: ({ params }) => {
          if (
            typeof params.prefix !== "string" ||
            !/^[a-z]+$/i.test(params.prefix)
          ) {
            throw new Response("Bad Request", {
              status: 400,
              statusText: "Category not found",
            });
          }
          return true;
        }
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <PageSuspense><ProfileLayout /></PageSuspense>
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <PageSuspense><Account /></PageSuspense>
          },
          {
            path: "orders",
            element: <PageSuspense><Orders /></PageSuspense>
          }
        ]
      }
    ]
  },
  {
    path: "/login",
    element: <PageSuspense><Login /></PageSuspense>
  },
  {
    path: "/register",
    element: <PageSuspense><Register /></PageSuspense>
  }
]);

export const AppRouter = () => {
  return (
     <RouterProvider router={router}/>
  )
}
