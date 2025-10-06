import { isAppError } from "../utils/error.js"

export const errorHandler=(error,_req,res,_next)=>{
    console.log("Error Handler",error)
    if(isAppError(error))
    {
        return res.status(error.statusCode).json(error.format());
    }

    return res.status(500).json({
        success:false,
        message:error.message,
        isOperational:false, // if the error is not classified 
        stack:error.stack,
    });

}