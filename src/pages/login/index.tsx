import React from "react";
import { useFormik } from "formik";
import { Form } from "react-bootstrap";
import InputProvider from "../../components/common/inputs/input-provider";
import ButtonComponent from "../../components/common/button";
import  type{ FieldConfig, LoginFormValues } from "../../types/form.types";
import  {  InputTypes } from "../../types/form.types";

import { loginSchema } from "./schema";
import { LoginPageStyles } from "./styles";

const LoginPage: React.FC = () => {
  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      console.log("Login data:", values);
    },
  });

  const connectField = (name: keyof LoginFormValues): FieldConfig => ({
    name,
    type: InputTypes.TEXT,
    fieldLabel: "",
    fieldValue: formik.values[name],
    onChangeFunction: (value) => formik.setFieldValue(name, value),
    onBlurFunction: () => formik.setFieldTouched(name, true),
    errorMessage: formik.touched[name] ? formik.errors[name] : "",
  });

  const fields: FieldConfig[] = [
    {
      ...connectField("email"),
      type: InputTypes.EMAIL,
      fieldLabel: "Email ID",
      placeholder: "Enter your email",
    },
    {
      ...connectField("password"),
      type: InputTypes.PASSWORD,
      fieldLabel: "Password",
      placeholder: "Enter your password",
    },
  ];

  const rememberField: FieldConfig = {
    ...connectField("rememberMe"),
    type: InputTypes.CHECKBOX,
    fieldLabel: "Remember me",
  };

  return (
    <LoginPageStyles>
      <div className="login-card">
        <div className="avatar-wrapper" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.6 0-6.75 1.8-6.75 4.125V20.25h13.5v-1.875c0-2.325-3.15-4.125-6.75-4.125Z" />
          </svg>
        </div>

        <Form onSubmit={formik.handleSubmit} noValidate>
          {fields.map((item) => (
            <InputProvider key={item.name} itemObject={item} />
          ))}

          <div className="options-row">
            <InputProvider itemObject={rememberField} />
            <a href="#forgot-password" className="forgot-link">
              Forgot Password?
            </a>
          </div>

          <ButtonComponent type="submit" isLoading={formik.isSubmitting}>
            Login
          </ButtonComponent>
        </Form>
      </div>
    </LoginPageStyles>
  );
};

export default LoginPage;