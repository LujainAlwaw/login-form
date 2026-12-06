import * as Yup from "yup";
import  type{ LoginFormValues } from "../../types/form.types";

export const loginSchema: Yup.ObjectSchema<LoginFormValues> = Yup.object({
  email: Yup.string()
    .trim()
    .required("Email ID is required.")
    .email("Please enter a valid email."),
  password: Yup.string()
    .required("Password is required.")
    .min(6, "Password must be at least 6 characters."),
  rememberMe: Yup.boolean().defined().default(false),
});