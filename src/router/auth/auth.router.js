import { Router } from "express";
import { USER_REGISTER } from "../../constant/route.constant.js";
import { validationDTO } from "../../middleware/validation.middleware.js";
import { createUserSchema } from "../../dtos/user.dto.js";
import { createUser } from "../../controller/user.controller.js";

export const authRouter = Router();

authRouter.post(USER_REGISTER, validationDTO(createUserSchema), createUser);
