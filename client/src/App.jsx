import React, { useEffect } from "react";
import {} from "react";
import {BrowserRouter as Router,Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import OTP from "./pages/OTP";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import { ToastContainer} from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { getuser } from "./store/slices/authSlice";
import { fetchAllUsers } from "./store/slices/userSlice";
import {fetchAllBooks} from "./store/slices/bookSlice";
import {fecthAllBorrowedBooks, fecthUserBorrowedBooks} from "./store/slices/borrowSlice"

const App = () => {
  const {user, isAuthenticated} = useSelector((state)=>state.auth);
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(getuser());
    dispatch(fetchAllBooks());
         if(isAuthenticated && user?.role === "user"){
 dispatch(fecthUserBorrowedBooks())
   }
    if(isAuthenticated && user?.role === "Admin"){
      dispatch(fetchAllUsers())
      dispatch(fecthAllBorrowedBooks());
    }
  },[isAuthenticated]);

 
 
 
  return <Router>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/password/forgot" element={<ForgotPassword/>}/>
      <Route path="/otp-verification/:email" element={<OTP/>}/>
      <Route path="/password/reset/:token" element={<ResetPassword/>}/>
    </Routes>
    < ToastContainer theme="dark" />
  </Router>;
};

export default App;
