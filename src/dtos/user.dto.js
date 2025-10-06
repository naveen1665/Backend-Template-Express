import yup from "yup";

export const createUserSchema = yup.object({
  userName: yup
    .string()
    .required("User Name is required")
    .min(2, "required min of 2")
    .max(10, "limit excedd"),
  email: yup
    .string()
    .required("email is missing")
    .matches(
      /^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Mail is Not valid"
    ),
  password: yup
    .string()
    .required("password is required")
    .min(6, "Enter Atleast 6 char")
    .max(20, "moretha 20 char"),
});

export const loginSchema = yup.object({
  username: yup
    .string()
    .required("User Name is required")
    .min(2, "required min of 2")
    .max(10, "limit excedd"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "minimum  6 character")
    .max(20, "max of 20 character"),
});

export class createUserDTO {
  constructor(data) {
    Object.assign(this,data);
  }
  validate() {
    return createUserSchema.validate(this, { abortEarly: false });
  }   
}
