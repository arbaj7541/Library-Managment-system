import {createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const authslice = createSlice({
    name:"auth ",
    initialState:{
        loading:false,
        error:null,
        message:null,
        user:null,
        isAuthenticated:false,
    },
    reducers:{
        registerRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        registerSucces(state,action){
            state.loading=false;
            state.message=action.payload.message;
        },
        registerFailed(state,action){
            state.loading = false;
            state.error = action.payload;
        },
        
        otpverificationRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        otpverificationSucces(state,action){
            state.loading=false;
            state.message=action.payload.message;
            state.isAuthenticated = true;
            state.user = action.payload.user;
        },
        otpverificationFailed(state,action){
            state.loading = false;
            state.error = action.payload;
        },

        loginRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        loginSucces(state,action){
            state.loading=false;
            state.message=action.payload.message;
            state.isAuthenticated = true;
            state.user = action.payload.user;
        },
        loginFailed(state,action){
            state.loading = false;
            state.error = action.payload;
        },

        logoutRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        logoutSucces(state,action){
            state.loading=false;
            state.message=action.payload;
            state.isAuthenticated = false;
            state.user = null;
        },
        logoutFailed(state,action){
            state.loading = false;
            state.error=action.payload;
            state.message=null;            
        },

        getuserRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        getuserSucces(state,action){
            state.loading=false;
            state.isAuthenticated = true;
            state.user = action.payload.user;
        },
        getuserFailed(state){
            state.loading = false;
            state.user=null;
            state.isAuthenticated=false;            
        },

        forgotPasswordRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        forgotPasswordSucces(state, action){
            state.loading=false;
            state.message=action.payload.message;
          
        },
        forgotPasswordFailed(state, action){
            state.loading = false;
            state.error = action.payload;  
        },
       
        resetPasswordRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        resetPasswordSucces(state,action){
            state.loading=false;
            state.message=action.payload;
            state.user=action.payload.user;
            state.isAuthenticated=true;
          
        },
        resetPasswordFailed(state,action){
            state.loading = false;
            state.error = action.payload;  
        },

        updatePasswordRequest(state){
            state.loading = true;
            state.error =null;
            state.message=null;
        },
        updatePasswordSucces(state,action){
            state.loading=false;
            state.message=action.payload;
          
        },
        updatePasswordFailed(state,action){
            state.loading = false;
            state.error = action.payload;  
        },




        resetAuthSlice(state){
            state.error=null;
            state.loading=false;
            state.message=null;
            state.user=state.user;
            state.isAuthenticated=state.isAuthenticated;

        },
    },
});


export const resetAuthSlice = () => (dispatch) =>{
    dispatch(authslice.actions.resetAuthSlice);
};

export const register = (data) => async(dispatch)=>{
 dispatch(authslice.actions.registerRequest());
 await axios.post("http://localhost:4000/api/v1/auth/register", data,{
    withCredentials:true,
    header:{
        "content-Type":"application/json"
    },
 }).then((res)=>{
    dispatch(authslice.actions.registerSucces(res.data));
 }).catch((error)=>{
    dispatch(authslice.actions.registerFailed(error?.response?.data?.message || error.message));
 })
};

export const otpVerification = (email,otp) => async(dispatch)=>{
    dispatch(authslice.actions.otpverificationRequest());
    await axios.post("http://localhost:4000/api/v1/auth/verify-otp", {email,otp},{
       withCredentials:true,
       header:{
        "content-Type":"application/json"
    },
    }).then((res)=>{
       dispatch(authslice.actions.otpverificationSucces(res.data));
    }).catch((error)=>{
       dispatch(authslice.actions.otpverificationFailed(error.response.data.message));
    })
   };

   export const login =(data) => async(dispatch)=>{
    dispatch(authslice.actions.loginRequest());
    await axios.post("http://localhost:4000/api/v1/auth/login", data ,{
       withCredentials:true,
       headers:{
        "content-Type":"application/json"
    },  
    }).then((res)=>{
       dispatch(authslice.actions.loginSucces(res.data));
    }).catch((error)=>{
       dispatch(authslice.actions.loginFailed(error.response.data.message));
    })
   };


   export const logout =() => async(dispatch)=>{
    dispatch(authslice.actions.logoutRequest());
    await axios.get("http://localhost:4000/api/v1/auth/logout",{
       withCredentials:true,
    }).then((res)=>{
       dispatch(authslice.actions.logoutSucces(res.data.message));
       dispatch(authslice.actions.resetAuthSlice());

    }).catch((error)=>{
       dispatch(authslice.actions.logoutFailed(error.response.data.message));
    })
   };
      
   export const getuser =() => async(dispatch)=>{
    dispatch(authslice.actions.getuserRequest());
    await axios.get("http://localhost:4000/api/v1/auth/me",{
       withCredentials:true,
    }).then((res)=>{
       dispatch(authslice.actions.getuserSucces(res.data));
    }).catch((error)=>{
       dispatch(authslice.actions.getuserFailed(error.response.data.message));
    })
   };
   
   export const forgotPassword =(email) => async(dispatch)=>{
    dispatch(authslice.actions.forgotPasswordRequest());
    await axios.post("http://localhost:4000/api/v1/auth/password/forgot", {email} ,{
       withCredentials:true,
       header:{
        "content-Type":"application/json"
    },
      
    }).then((res)=>{
       dispatch(authslice.actions.forgotPasswordSucces(res.data));
    }).catch((error)=>{
       dispatch(authslice.actions.forgotPasswordFailed(error.response.data.message));
    })
   };

   export const resetPassword =(data,token) => async(dispatch)=>{
    dispatch(authslice.actions.resetPasswordRequest());
    await axios.put(`http://localhost:4000/api/v1/auth/password/reset/${token}`, data ,{
       withCredentials:true,
       header:{
        "content-Type":"application/json"
    },
      
    }).then((res)=>{
       dispatch(authslice.actions.resetPasswordSucces(res.data.message));
    }).catch((error)=>{
       dispatch(authslice.actions.resetPasswordFailed(error.response.data.message));
    })
   };

   export const updatePassword =(data) => async(dispatch)=>{
    dispatch(authslice.actions.updatePasswordRequest());
    await axios.put(`http://localhost:4000/api/v1/auth/password/update`, data ,{
       withCredentials:true,
       header:{
        "content-Type":"application/json"
    },
      
    }).then((res)=>{
       dispatch(authslice.actions.updatePasswordSucces(res.data.message));
    }).catch((error)=>{
       dispatch(authslice.actions.updatePasswordFailed(error.response.data.message));
    })
   };


   export default authslice.reducer;


   