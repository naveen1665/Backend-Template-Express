import mongoose, { Schema } from "mongoose";
import { SCHEMA_CONSTANT } from "../constant/schema.constant.js";

const userSchema=mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

export const User=mongoose.model(SCHEMA_CONSTANT.USER,userSchema);