import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";

const borrowSlice = createSlice
({
    name: "borrow",
    initialState: {
        loading: false,
        error: null,
        userBorrowedBooks: [],
        allBorrowedBooks: [],
        message: null,
    },
    reducers:{
        fetchUserBorrwedBooksRequest(state){
            state.loading=true;
            state.error = null;
            state.message = null;
        },
        fetchUserBorrwedBooksSuccess(state,action){
            state.loading = false;
            state.userBorrowedBooks = action.payload
        },
        fetchUserBorrwedBooksFailed(state,action){
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },


        recordBooksRequest(state){
            state.loading=true;
            state.error = null;
            state.message = null;
        },
        recordBooksSuccess(state, action){
            state.loading = false;
            state.message = action.payload
        },
            
       
        recordBooksFailed(state,action){
            state.loading = false;
            state.error = action.payload;
                state.message = null;
        },


        fetchAllBorrwedBooksRequest(state){
            state.loading=true;
            state.error = null;
            state.message = null;
        },
        fetchAllBorrwedBooksSuccess(state,action){
            state.loading = false;
            state.allBorrowedBooks = action.payload
        },
        fetchAllBorrwedBooksFailed(state,action){
            state.loading = false;
            state.error = action.payload;
            state.message = null;
        },
           
        returnBooksRequest(state){
            state.loading=true;
            state.error = null;
        },

        returnBooksSuccess(state, action){
            state.loading = false;
            state.message = action.payload
        },
            
       
        returnBooksFailed(state,action){
            state.loading = false;
            state.error = action.payload;
        },
        resetBorrowSlice(state){
            state.loading = false;
            state.error = null;
            state.message = null;

        }
    },

});

export const fecthUserBorrowedBooks = ()=> async(dispatch)=>{
    dispatch(borrowSlice.actions.fetchUserBorrwedBooksRequest());
    await axios.get("http://localhost:4000/api/v1/borrow/my-borrowed-books", 
        {
       withCredentials:true,
    }).then((res)=>{
       dispatch(borrowSlice.actions.fetchUserBorrwedBooksSuccess(res.data.borrowedBooks));
    }).catch((error)=>{
       dispatch(borrowSlice.actions.fetchUserBorrwedBooksFailed(error?.response?.data?.message || error.message));
    });
};


export const fecthAllBorrowedBooks = ()=> async(dispatch)=>{
    dispatch(borrowSlice.actions.fetchAllBorrwedBooksRequest());
    await axios.get("http://localhost:4000/api/v1/borrow/borrowed-books-by-user", 
        {
       withCredentials:true,
    }).then((res)=>{
       dispatch(borrowSlice.actions.fetchAllBorrwedBooksSuccess(res.data.borrowedBooks));
    }).catch((error)=>{
       dispatch(borrowSlice.actions.fetchAllBorrwedBooksFailed(error?.response?.data?.message || error.message));
    })
}

export const recordBorrowedBook = (email, id)=> async(dispatch)=>{
    dispatch(borrowSlice.actions.recordBooksRequest());
    await axios.post(`http://localhost:4000/api/v1/borrow/record-borrow-book/${id}`, {email},
        {
       withCredentials:true,
       headers:{
        "Content-Type": "application/json",
       }
    }).then((res)=>{
       dispatch(borrowSlice.actions.recordBooksSuccess(res.data.message));
    }).catch((error)=>{
       dispatch(borrowSlice.actions.recordBooksFailed(error?.response?.data?.message || error.message));
    });
};


export const returnBook = (email, bookId) => async (dispatch) => {
  try {
    dispatch(borrowSlice.actions.returnBooksRequest());

    const response = await axios.put(
      `http://localhost:4000/api/v1/borrow/return-borrowed-books/${bookId}`,
      { email },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json", 
        },
      }
    );

    dispatch(borrowSlice.actions.returnBooksSuccess(response.data.message));
  } catch (error) {
    console.error("Return book error:", error); 
    dispatch(
      borrowSlice.actions.returnBooksFailed(
        error?.response?.data?.message || error.message
      )
    );
  }
};





















export const resetBorrowSlice = ( ) => (dispatch) =>{
    dispatch(borrowSlice.actions.resetBorrowSlice());
};

export default borrowSlice.reducer;