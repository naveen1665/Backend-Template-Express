import { Router } from "express";
import { API_AUTH } from "../constant/route.constant.js";
import { authRouter } from "./auth/auth.router.js";
import { errorHandler } from "../middleware/errorhandler.js";

export const approuter = Router();

approuter.use(errorHandler);
approuter.use(API_AUTH, authRouter);
