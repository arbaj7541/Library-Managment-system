import {createSlice, isAction} from "@reduxjs/toolkit";
import axios from "axios";
import { toggleAddBookPopup } from "./popUpSlice";

const bookSlice = createSlice({
    name: "book",
    initialState:{
        loading: false,
        error: null,
        messaage: null,
        books: [],
    },
    reducers: {
        fetchBooksRequest(state){
            state.loading=true;
            state.error = null;
            state.messaage = null;
        },
        fetchBooksSuccess(state,action){
            state.loading=true;
            state.books = action.payload;
          

        },
        fetchBooksFailed(state, action){
            state.loading=false;
            state.error = action.payload;
            state.messaage = null;

        },


        addBooksRequest(state){
            state.loading=true;
            state.error = null;
            state.messaage = null;
        },
        addBooksSuccess(state,action){
            state.loading=false;
            state.books = action.payload;
          
        },
        addBooksFailed(state, action){
            state.loading=false;
            state.error = action.payload;
        
        },

        resetBookSlice(state){
            state.loading=false;
            state.error = null;
            state.messaage = null;
        },

    },
});
export const fetchAllBooks = () => async(dispatch) => {
    dispatch(bookSlice.actions.fetchBooksRequest());
    await axios.get("http://localhost:4000/api/v1/book/all", {
        withCredentials: true
    })
    .then((res)=>{
        dispatch(bookSlice.actions.fetchBooksSuccess(res.data.books))
    }).catch
    ((err)=>{
        dispatch(bookSlice.actions.fetchBooksFailed(err.response.data.messaage));
    });
};

export const addBook = (data) => async(dispatch) => {
    dispatch(bookSlice.actions.addBooksRequest());
    await axios.post("http://localhost:4000/api/v1/book/admin/add", data, {
        withCredentials: true,
        headers: {
            "content-Type": "application/json",
        },
    })
    .then((res)=>{
        dispatch(bookSlice.actions.addBooksSuccess(res.data.messaage));
        dispatch(toggleAddBookPopup())
    }).catch
    ((err)=>{
        dispatch(bookSlice.actions.addBooksFailed(err.response.data.messaage))
    })
};
export const resetBookSlice = () => (dispatch) =>{
    dispatch(bookSlice.actions.resetBookSlice())
}

 export default bookSlice.reducer;