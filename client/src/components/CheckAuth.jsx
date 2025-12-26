import { checkAdmin } from "@/redux/auth";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router-dom";


function CheckAuth() {
    const dispatch = useDispatch();
    const{ user , isAuthenticated , isLoading} = useSelector((state)=>state.auth);

    useEffect(()=>{
        dispatch(checkAdmin())
    },[dispatch])

   if (isLoading) {
    return (
      <div className="flex min-h-screen items-center bg-zinc-950 justify-center text-white">
        Checking authentication...
      </div>
    )
  }

   if (!isAuthenticated || user?.role !== "admin") {
    return <Navigate to="/admin/login" replace />
  }
   

  return (
    <>
        <Outlet />
    </>
  )
}

export default CheckAuth