import { createUserDTO } from "../dtos/user.dto.js";
import { handelCreateUser } from "../services/user.services.js";
export const createUser = async (req, res, next) => {
  try {
    console.log(req.body);
    const newUser = new createUserDTO(req.body);
    console.log(newUser)
    const result = await handelCreateUser(newUser); // renamed to result
    console.log (result);
    res.status(result.statuscode).json(result);     // use Express res
  } catch (error) {
    next(error);
  }
};
