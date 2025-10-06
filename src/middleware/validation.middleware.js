import { ValidationError } from "../utils/error.js";

export const validationDTO=(schema)=>async(req,res,next)=> {
    try {
        await schema.validate(req.body,{abortEarly:false});
        next();
    } catch (err) {
        console.log(err);
        if(err.name==="ValidationError")
        {
            const error=err.inner.map((e)=>({message:e.message}));
            return next(new ValidationError(error));
        }
        next(err);  
    }
}