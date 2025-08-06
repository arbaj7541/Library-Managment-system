import mongoose from "mongoose";

export const connectDB = () =>{
    mongoose
    .connect(process.env.MONGO_URI, {
        dbName: "MERN_STACK_LIBRERY_MANAGMENT_SYSTEM",
    }).then(()=>{
        console.log("succesfully.")
    }).catch(err=>{
        console.log(`error ${err}`)
    });
};