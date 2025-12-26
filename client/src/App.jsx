import { createBrowserRouter , RouterProvider } from "react-router-dom";
import Login from "./pages/admin/Login";
import { Toaster } from "react-hot-toast"
import AdminLayout from "./components/admin/AdminLayout";
import CheckAuth from "./components/CheckAuth";
import Blogs from "./pages/admin/Blogs";
import path from "path";
import AddBlog from "./pages/admin/AddBlog";
import Categories from "./pages/admin/Categories";
import Home from "./pages/user/Home";
import Blog from "./pages/user/Blog";




function App() {
  
   const router = createBrowserRouter([
        {
          path : 'admin/login',
          element : <Login/>
        },{
          path : 'admin',
          element : <CheckAuth />,
          children : [
            {
              element : <AdminLayout />,
              children : [
                {
                  index : true,
                  element : <Blogs/>
                },{
                  path : 'blog',
                  element : <AddBlog />
                },{
                  path : 'categories',
                  element : <Categories />
                }
              ]
            }
          ]
        },
        {
          path : '/',
          element : <Home />
        },{
          path : 'blog/:slug',
          element : <Blog />
        }

   ])

  return (
    <>
       <Toaster position="top-right" />
      <RouterProvider  router={router}>
      </RouterProvider>
    </>
  )
}

export default App
